import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Observable, catchError, of, tap, throwError} from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient,private cookieService: CookieService) { }

  private url = 'http://localhost:3000';
  
  setConsent( consent: boolean){
    console.log('SET CONSENT');
    this.cookieService.set('consent', String(consent));
    const expirationDate = new Date(new Date().getTime() + 3600 * 3000);
    this.cookieService.set('expirationConsent', expirationDate.toISOString());
  }

  checkConsent(){
    const accepted = this.cookieService.get('consent');
    const expirationAccepted = this.cookieService.get('expirationConsent');
    if (!accepted || !expirationAccepted) {
      return false;
    }
    // console.log('accepted',accepted);
    // console.log('expirationAccepted',expirationAccepted);
    
    // this.cookieService.delete('consent');
    // this.cookieService.delete('expirationConsent');
    // console.log('accepted',accepted);
    // console.log('expirationAccepted',expirationAccepted);
    return true;
  }

  deleteConsent(){
    this.cookieService.delete('accepted');
    this.cookieService.delete('expirationAccepted');
  }

  getUsers(): Observable<any>
  { //only admin can use this method
    if (this.isAdmin()){
      const token = this.getToken();
      let url = this.url + '/admin/users';
      const headers = { 'admin-access-token' : token };
      // console.log('Admin token: ' + token);
      return this.http.get(url, {headers})
    }else{
      console.error('You are not an admin')
      return of(null);
    }
  }

  getdataUser(): Observable<any>{
    if(this.checkAuthValidity()){ 
      const token = this.getToken();
      let url = this.url + '/user/data';
      const headers = { 'access-token' : token };
      return this.http.get(url, {headers})
    }
    else{
      console.error('You are not logged in')
      return of(null);
    }
  }


  deleteRegistrationUser(email: string): Observable<any>
  { //only admin can use this method
    if (this.isAdmin()){
      const token = this.getToken();
      let url = this.url + '/admin/deleteUser';
      const headers = { 'admin-access-token' : token };
      // console.log('Admin token: ' + token+email);
      return this.http.delete(url, {headers, params: {email: email}}).pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 400 ) {
            console.error('Error in deleting user');
            return of(false); 
          }
          return throwError(() => new Error(error.message))
        })
      );
    }
    else{
      console.error('You are not an admin')
      return of(null);
    }
  }

  deleteAccount(email: string,password:string): Observable<any>
  { 
    if (this.checkAuthValidity()){
      let url = this.url + '/user/deleteUser';
      const headers = { 'user-email' : email };
      return this.http.delete(url, 
        {headers, params: {password: password}}).pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 400 ) {
            console.error('Error in deleting user');
            return of(false); 
          }
          return throwError(() => new Error(error.message))
        }),
        tap((res) => {
          if(res){
            console.log("res1 =",res);
            this.clearAuthData();
          }
        })
      );
    }
    else{
      console.error('You have to be logged in to delete your account')
      return of(false);
    }
  }

  
  setAccessUser( user: NgForm){  
    let url = this.url + '/login';
    return this.http.post<any>(url, user.value).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 400 && error.error.error === 'Invalid email or password') {
          // Handle the error here
          console.error('Invalid email or password');
          return of(false); // return false when email is invalid
        }
        // Re-throw the error if it's not the one we're handling
        return throwError(() => new Error(error.message))
      }),
      tap((res) => {
        if (res.token) {
          if(res.message === 'User logged in successfully'){
            console.log(`${res.message}`);
            console.log(`Token = ${res.token}`);
            // Save token and expiration date
            const expirationDate = new Date(new Date().getTime() + 3600 * 1000); // 1 hour from now
            this.saveAuthData(res.token, expirationDate);
          }else{
            console.log(`${res.message}`); 
            console.log(`Token = ${res.token}`);
            // Save token and expiration date
            const expirationDate = new Date(new Date().getTime() + 3600 * 1000); // 1 hour from now
            this.saveAuthData(res.token, expirationDate);
            this.setAdmin(); 
          }
          
        } else{console.error('Token not found')}
      })
    );
  }

  setRegisterUser(user: NgForm){ 
    let url = this.url + '/register';
    return this.http.post<any>(url, user.value).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 400 && error.error.error === 'Email already exists') {
          // Handle the error here
          console.error('Email already exists');
          return of(false); // return false when email already exists
        }
        // Re-throw the error if it's not the one we're handling
        return throwError(() => new Error(error.message))
      }),
      tap((res) => {
        if (res.token) {
          console.log(`${res.message}`);
          console.log(`Token = ${res.token}`);
          // Save token and expiration date
          const expirationDate = new Date(new Date().getTime() + 3600 * 1000); // 1 hour from now
          this.saveAuthData(res.token, expirationDate);
        }else{console.error('Token not found')}
      })
    );
  }
  
  isAdmin(){
    const admin = this.cookieService.get('admin');
    if(admin === 'admin-secret-key'){
      return true;
    }else{  
      return false;
    }
  }

  private setAdmin(){
    this.cookieService.set('admin', 'admin-secret-key');
  }


  private saveAuthData(token: string, expirationDate: Date) {
    this.cookieService.set('token', token);
    this.cookieService.set('expiration', expirationDate.toISOString());
  }

  clearAuthData() {
    this.cookieService.delete('token');
    this.cookieService.delete('expiration');
    this.cookieService.delete('admin');
  }

  private getAuthData() {
    const token = this.cookieService.get('token');
    const expirationDate = this.cookieService.get('expiration');
    if (!token || !expirationDate) {
      return;
    }
    return {
      token: token,
      expirationDate: new Date(expirationDate)
    }
  }

  getToken() {
    return this.cookieService.get('token');
  }

  checkAuthValidity() { //function to check if the token is valid, so if the user is logged in
    const authInformation = this.getAuthData();
    if (!authInformation) {
      this.clearAuthData();
      return false;
    }
    const now = new Date();
    const expiresIn = authInformation.expirationDate.getTime() - now.getTime();
    if (expiresIn > 0) {
      // Token is still valid
      return true;
    } else {
      // Token has expired
      this.clearAuthData();
      return false;
    }
  }


    // Add items to the orders
    addToOrders(items: string[], total: number): Observable<any> {
      if(this.checkAuthValidity()){
        const token = this.getToken();
        let url = this.url + '/addToOrders';
        const headers = { 'access-token' : token };
        const orderDate = new Date(); // Add this line to get the current date and time
        return this.http.post(url, {items, total, orderDate}, {headers}).pipe(
          catchError((error: HttpErrorResponse) => {
            if (error.status === 400 ) {
              console.error('Error in adding items to orders');
              return of(false); 
            }
            return throwError(() => new Error(error.message))
          })
        );
      }
      return of(true); // Add this line to return a default value
    }

    // Get the orders if admin
    getOrders(): Observable<any> {
      if(this.isAdmin()){
        const token = this.getToken();
        let url = this.url + '/admin/orders';
        const headers = { 'admin-access-token' : token };
        return this.http.get(url, {headers});
      }else{
        console.error('You are not an admin');
        return of(null);
      }
    }

    setQuantity(number: number, whichSize: string, nameCloth:string): Observable<any> {
      if(this.isAdmin()){
        const token = this.getToken();
        let url = this.url + '/admin/quantity';
        const headers = { 'admin-access-token' : token };
        return this.http.post(url, {number, whichSize, nameCloth}, {headers}).pipe(
          catchError((error: HttpErrorResponse) => {
            if (error.status === 400 ) {
              console.error('Error in setting quantity');
              return of(false); 
            }
            return throwError(() => new Error(error.message))
          })
        );
      }else{
        console.error('You are not an admin');
        return of(null);
      }
    }

    setElement(name: string, price: number, type:string): Observable<any> {
      if(this.isAdmin() && price >= 0){
        let quantityS=5; let quantityM=5; let quantityL=5; let images :string[]= [];
        const token = this.getToken();
        let url = this.url + '/admin/addElement';
        const headers = { 'admin-access-token' : token };
        return this.http.post(url, {name, price, quantityS, quantityM, quantityL,images,type}, {headers}).pipe(
          catchError((error: HttpErrorResponse) => {
            if (error.status === 400 ) {
              console.error('Error in setting element');
              return of(false); 
            }
            return throwError(() => new Error(error.message))
          })
        );
      }else{
        console.error('You are not an admin');
        return of(null);
      }
    }

}
