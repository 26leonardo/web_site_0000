import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { CookieService } from 'ngx-cookie-service';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ItemsService {
  kartObjects: {
    [name: string]: {
      name: string;
      quantityL: number;
      quantityM: number;
      quantityS: number;
      path: string;
      price: number;
      dispoinibility: string;
    };
  } = {};
  private url = 'http://localhost:3000';
  constructor(
    private http: HttpClient,
    private users: AuthService,
    private cookieService: CookieService
  ) {}

  getUrlHomeMF() {
    let url = this.url + '/homeManWoman';
    // console.log("homeManWoman")
    return this.http.get(url,{ responseType : "json"});
  }

  getUrlHomeA() {
    let url = this.url + '/homeAccessories';
    // console.log("homeManWoman")
    return this.http.get(url);
  }

  getStorage(): Observable<any> {
    if (this.users.isAdmin()) {
      const token = this.users.getToken();
      let url = this.url + '/admin/storage';
      const headers = { 'admin-access-token': token };
      return this.http.get(url, { headers });
    } else {
      console.error('You are not an admin');
      return of(null);
    }
  }

  getElemntM(name: string) {
    let url = this.url + '/clothM';
    return this.http.get(url, { params: { name: name },responseType : "json" });
  }

  getElemntW(name: string) {
    let url = this.url + '/clothW';
    return this.http.get(url, { params: { name: name } });
  }

  getElemntA(name: string) {
    let url = this.url + '/clothA';
    return this.http.get(url, { params: { name: name } });
  }

  payDeleteElements(): Observable<any> {
    let kartListObj = this.getShoppingKart();
    if (kartListObj) {
      let deleteList = [];
      for (const key in kartListObj) {
        if (kartListObj.hasOwnProperty(key)) {
          const element = kartListObj[key];
          deleteList.push([
            element.name,
            element.quantityL,
            element.quantityM,
            element.quantityS,
          ]);
        }
      }
      if (this.users.checkAuthValidity()) {
        const token = this.users.getToken();
        let url = this.url + '/user/pay';
        const headers = { authorization: token };
        console.log(deleteList);
        return this.http.delete(url, { body: deleteList, headers: headers });
      } else {
        console.error('You are not logged in');
        return of(null);
      }
    } else {
      console.error('No kartList found');
      return of(null);
    }
  }

  // COOKIES SHOPPING KART

  saveShoppingKart(
    name: string,
    path: string,
    size: string,
    price: number,
    dispoinibility: any
  ) {
    let kartObjects: any;
    let kartList = this.cookieService.get('kartList');
    if (kartList) {
      kartObjects = JSON.parse(kartList);
      if (kartObjects[name]) {
        //add to size
        if (size === 'L') {
          kartObjects[name].quantityL += 1;
        } else if (size === 'M') {
          kartObjects[name].quantityM += 1;
        } else if (size === 'S') {
          kartObjects[name].quantityS += 1;
        } else {
          console.error('No size found');
        }
      } else {
        if (size === 'L') {
          kartObjects[name] = {
            name: name,
            quantityL: 1,
            quantityM: 0,
            quantityS: 0,
            path: path,
            price: price,
            dispoinibility: dispoinibility,
          };
        } else if (size === 'M') {
          kartObjects[name] = {
            name: name,
            quantityL: 0,
            quantityM: 1,
            quantityS: 0,
            path: path,
            price: price,
            dispoinibility: dispoinibility,
          };
        } else if (size === 'S') {
          kartObjects[name] = {
            name: name,
            quantityL: 0,
            quantityM: 0,
            quantityS: 1,
            path: path,
            price: price,
            dispoinibility: dispoinibility,
          };
        } else {
          console.error('No size found');
        }
      }
    } else {
      kartObjects = { [name]: { name: name, quantity: 1, path: path } };
      if (size === 'L') {
        kartObjects = {
          [name]: {
            name: name,
            quantityL: 1,
            quantityM: 0,
            quantityS: 0,
            path: path,
            price: price,
            dispoinibility: dispoinibility,
          },
        };
      } else if (size === 'M') {
        kartObjects = {
          [name]: {
            name: name,
            quantityL: 0,
            quantityM: 1,
            quantityS: 0,
            path: path,
            price: price,
            dispoinibility: dispoinibility,
          },
        };
      } else if (size === 'S') {
        kartObjects = {
          [name]: {
            name: name,
            quantityL: 0,
            quantityM: 0,
            quantityS: 1,
            path: path,
            price: price,
            dispoinibility: dispoinibility,
          },
        };
      } else {
        console.error('No size found');
      }
    }
    if (!this.cookieService.get('expirationKart')) {
      const expirationDate = new Date(new Date().getTime() + 3600 * 1000);
      this.cookieService.set('expirationKart', expirationDate.toISOString());
    }
    this.cookieService.set('kartList', JSON.stringify(kartObjects));
    console.log(
      'checksave =',
      JSON.parse(this.cookieService.get('kartList'))[name].name
    );
    this.updateCookie();
  }

  getShoppingKart() {
    const kartList = this.cookieService.get('kartList');
    const expirationDate = this.cookieService.get('expirationKart');
    // console.log("kart 2= ",kartList,"expirationKart=", expirationDate)
    if (!kartList || !expirationDate) {
      return;
    }
    const kartListObj = JSON.parse(kartList);
    if (Object.keys(kartListObj).length === 0) {
      return;
    } else {
      return JSON.parse(kartList);
    }
  }

  getShoppingKartCost(): number {
    const kartList = this.cookieService.get('kartList');
    const expirationDate = this.cookieService.get('expirationKart');
    if (!kartList || !expirationDate) {
      return 0;
    }
    const kartListObj = JSON.parse(kartList);
    if (Object.keys(kartListObj).length === 0) {
      return 0;
    } else {
      let cost = 0;
      for (const key in kartListObj) {
        if (kartListObj.hasOwnProperty(key)) {
          const element = kartListObj[key];
          cost +=
            (element.quantityL + element.quantityM + element.quantityS) *
            element.price;
        }
      }
      return cost;
    }
  }
  getShoppingKartNameItems(): string[] {
    const kartList = this.cookieService.get('kartList');
    const expirationDate = this.cookieService.get('expirationKart');
    if (!kartList || !expirationDate) {
      return [];
    }
    const kartListObj = JSON.parse(kartList);
    if (Object.keys(kartListObj).length === 0) {
      return [];
    } else {
      let itemsnames = [];
      for (const key in kartListObj) {
        if (kartListObj.hasOwnProperty(key)) {
          const element = kartListObj[key];
          // repeat the name for each size take 
          for (let i = 0; i < (element.quantityL+element.quantityM+element.quantityS); i++){
            itemsnames.push(element.name);
          }
        }
      }
      return itemsnames;
    }
  }

  getDisponibilityItem(name: string, checkSize: string) {
    const kartList = this.cookieService.get('kartList');
    const expirationDate = this.cookieService.get('expirationKart');
    //the heck is do very offeten from the html cloth
    //console.log("kart 2= ",kartList,"expirationKart=", expirationDate)
    if (!kartList || !expirationDate) {
      return 0;
    } else {
      const kartListObj = JSON.parse(kartList);
      // Check if kartListObj is empty --> whit one line kartListObj[name]?.quantity || 0 It uses the optional chaining operator (?.) to access quantity only if kartListObj[name] is not undefined or null. If kartListObj[name] is undefined or null, or if kartListObj[name].quantity is undefined, it will return 0.
      if (Object.keys(kartListObj).length === 0) {
        return 0;
      } else if (kartListObj[name]) {
        if (checkSize === 'L') {
          return kartListObj[name].quantityL;
        } else if (checkSize === 'M') {
          return kartListObj[name].quantityM;
        } else if (checkSize === 'S') {
          return kartListObj[name].quantityS;
        } else {
          console.error('No checkSize found');
          return 0;
        }
      } else {
        return 0;
      }
    }
  }

  clearAuthData() {
    this.cookieService.delete('expirationKart');
    this.cookieService.delete('kartList');
    this.updateCookie();
  }

  addItemCookies(name: string, size: string) {
    let kartList = this.cookieService.get('kartList');
    if (kartList) {
      let kartObjects = JSON.parse(kartList);
      if (kartObjects[name]) {
        if (
          size === 'L' &&
          kartObjects[name].dispoinibility[0] - kartObjects[name].quantityL > 0
        ) {
          kartObjects[name].quantityL += 1;
        } else if (
          size === 'M' &&
          kartObjects[name].dispoinibility[1] - kartObjects[name].quantityM > 0
        ) {
          kartObjects[name].quantityM += 1;
        } else if (
          size === 'S' &&
          kartObjects[name].dispoinibility[2] - kartObjects[name].quantityS > 0
        ) {
          kartObjects[name].quantityS += 1;
        } else {
          console.error('Negative number of clothes');
        }
      } else {
        console.error('No name found');
      }
      this.cookieService.set('kartList', JSON.stringify(kartObjects));
    } else {
      console.error('No kartList found');
    }
    this.updateCookie();
  }

  clearItemCookies(name: string, size: string) {
    let kartList = this.cookieService.get('kartList');
    if (kartList) {
      let kartObjects = JSON.parse(kartList);
      if (kartObjects[name]) {
        if (size === 'L') {
          if (kartObjects[name].quantityL >= 1) {
            kartObjects[name].quantityL -= 1;
          } else {
            console.error('Negative number of clothes');
          }
        } else if (size === 'M') {
          if (kartObjects[name].quantityM >= 1) {
            kartObjects[name].quantityM -= 1;
          } else {
            console.error('Negative number of clothes');
          }
        } else if (size === 'S') {
          if (kartObjects[name].quantityS >= 1) {
            kartObjects[name].quantityS -= 1;
          } else {
            console.error('Negative number of clothes');
          }
        } else {
          console.error('No size found');
        }
      } else {
        console.error('No name found');
      }
      if (
        kartObjects[name].quantityL === 0 &&
        kartObjects[name].quantityM === 0 &&
        kartObjects[name].quantityS === 0
      ) {
        delete kartObjects[name];
        this.updateCookie();
      }
      this.cookieService.set('kartList', JSON.stringify(kartObjects));
    } else {
      console.error('No kartList found');
    }
  }

  //observable cookie
  private cookieSubject = new BehaviorSubject(this.getCookieLenght());

  private getCookieLenght() {
    const kartList = this.cookieService.get('kartList');
    const expirationDate = this.cookieService.get('expirationKart');
    if (!kartList || !expirationDate) {
      return 0;
    }
    const kartListObj = JSON.parse(kartList);
    if (Object.keys(kartListObj).length === 0) {
      return 0;
    } else {
      return Object.keys(kartListObj).length;
    }
  }

  updateCookie() {
    setTimeout(() => {
      console.log('update cookie', this.getCookieLenght());
      this.cookieSubject.next(this.getCookieLenght());
    }, 100);
  }
  //observable
  get cookie$() {
    return this.cookieSubject.asObservable();
  }
}



