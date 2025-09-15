import { Component, Input, OnInit } from '@angular/core';
import { NavigationStart, Router, Event as NavigationEvent} from '@angular/router';
import { ItemsService } from '../../services/items.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-cloth',
  templateUrl: './cloth.component.html',
  styleUrl: './cloth.component.css'
})
export class ClothComponent implements OnInit{
  url = 'http://localhost:3000/';
  name = '';
  quantityL= 0;
  quantityM = 0;
  quantityS= 0;
  price = 0;
  images : any = [];
  indexImg = 0;
  size = 'L';
  

  @Input() nameSelectedCloth: any;

  request =0;

  constructor(private router: Router, private dataService:ItemsService,) { }

  ngOnInit(): void {
    let path = this.getCurrentPath(); // Call the getCurrentPath method to get the current path.
    // console.log("Hai cliccato",this.nameSelectedCloth);
    if (this.nameSelectedCloth) { 
      path = path+'/'+this.nameSelectedCloth
      // console.log("Path:", path);
      //this path does not change the actual page, It changes only tha name url
      this.router.navigate([path]); 
      this.checkPathCategory();
    } else { //caso in cui si ricarichi la pagina o si acceda direttamente 
      let pathArray = path.split('/');
      let lastElement = pathArray[pathArray.length - 1];
      if (lastElement === 'idCloth') { //caso in cui si ricarichi la pagina e non si è selezionato nessun elemento
        pathArray.pop(); // Remove the last element
        let newPath = pathArray.join('/'); // Join the elements back into a string
        this.router.navigate([newPath]);
      } else { 
        this.nameSelectedCloth = lastElement;
        this.checkPathCategory();
      }
    }
    this.router.events
    .pipe(filter((event: NavigationEvent): event is NavigationStart => event instanceof NavigationStart))
    .subscribe((event: NavigationStart) => {
      if (event.navigationTrigger === 'popstate') {
        // The back button was pressed
        let path = this.getCurrentPath();
        let pathArray = path.split('/');
        let lastElement = pathArray[pathArray.length - 2];//you are in idCloth/something when tou do this
        console.log("lastElement:", lastElement);
        if (lastElement === 'idCloth') {
          pathArray.pop(); // Remove the last 2 elements
          pathArray.pop();
          console.log("newpathArray:", pathArray);
          let newPath = pathArray.join('/'); // Join the elements back into a string
          this.router.navigate([newPath]); 
        }
      }
    });
  }
  private getCurrentPath() {
    const currentPath = this.router.url;
    // console.log('Current path:', currentPath);
    return currentPath;
  }
  private setData(data : any){
    // console.table(data);
    this.name = data.name;
    this.quantityL = data.quantityL;
    this.quantityM = data.quantityM;
    this.quantityS = data.quantityS;
    this.price = data.price;
    this.images = data.images;
    // console.log('Name:', this.name);
    // console.log('Quantity:', this.quantityM, this.quantityL, this.quantityS);
    // console.log('Price:', this.price);
    // console.log('Images:', this.images);
  }
  addToKart(){
    this.dataService.saveShoppingKart(this.name,this.url+this.images[1],this.size, this.price,[this.quantityL,this.quantityM,this.quantityS]);
  }

  removeFromKart(){
    this.dataService.clearItemCookies(this.name,this.size);
  }

  getMenElement(){
    this.dataService.getElemntM(this.nameSelectedCloth).subscribe((data: any) => {
      if(!data){ 
        console.error('No data found');
      } else {
        // console.log('dati arrivati')
        this.setData(data);
      }
    });
  }

  getWomenElement(){
    this.dataService.getElemntW(this.nameSelectedCloth).subscribe((data: any) => {
      if(!data){ 
        console.error('No data found');
      } else {
        // console.log('dati arrivati')
        this.setData(data);
      }
    });
  }

  getAccessoriesElement(){
    this.dataService.getElemntA(this.nameSelectedCloth).subscribe((data: any) => {
      if(!data){ 
        console.error('No data found');
      } else {
        // console.log('dati arrivati')
        this.setData(data);
      }
    });
  }

  checkPathCategory() {
    const currentPath = this.getCurrentPath();
    if (currentPath.includes('/men/')) {
      this.getMenElement();
    } else if (currentPath.includes('/women/')) {
      this.getWomenElement();
    } else if (currentPath.includes('/accessories/')) {
      this.getAccessoriesElement();
    } else {
      console.error('No category found');
    }
  }

  
  chekDisponibility(): boolean{
    let quantity = this.quantityL;
    let less = this.dataService.getDisponibilityItem(this.nameSelectedCloth,this.size);
    if(this.size == 'M'){
      quantity = this.quantityM;
    }else if(this.size == 'S'){
      quantity = this.quantityS;
    }else{
      quantity = this.quantityL;
    }
    if(quantity - less<= 0){
      return true;
    }else{
      return false;
    }
  }
}
