import { Component, OnInit } from '@angular/core';
import { ItemsService } from '../../services/items.service';

@Component({
  selector: 'app-shopping-kart',
  templateUrl: './shopping-kart.component.html',
  styleUrl: './shopping-kart.component.css'
})
export class ShoppingKartComponent implements OnInit{
  urlImg : string[]=[];
  names : string[]=[];
  quantity : any[]=[];
  prices : number[]=[];
  constructor(private dataService: ItemsService) { }
  ngOnInit(): void {
    this.setData();
  }
  deleteAllKart(){
    this.dataService.clearAuthData();
    this.setData();
  }

  setData(){
    this.urlImg =[];
    this.names =[];
    this.quantity =[];
    this.prices =[];
    if(!this.dataService.getShoppingKart()){
      console.log('Kart is empty');
    }else{
      let data = this.dataService.getShoppingKart();
      console.log("shopping kart",data);
      for (let key in data) {
        this.names.push(data[key].name);
        let temp =[];
        temp.push(data[key].quantityL);
        temp.push(data[key].quantityM);
        temp.push(data[key].quantityS);
        this.quantity.push(temp);
        this.urlImg.push(data[key].path);
        this.prices.push(data[key].price);
      }
      // console.log('Names:', this.names);
      // console.log('Quantity:', this.quantity);
      // console.log('urlImg:', this.urlImg);
      // console.log('Prices:', this.prices);
    }
  }

  addItem(name : string, size:any){ 
    if(size ==0){
      size = 'L';
    }else if(size ==1){
      size = 'M';
    }else{
      size = 'S';
    }
    // console.log('Name:', name, 'Size:', size);
    this.dataService.addItemCookies(name, size);
    this.setData();
  }
  deleteItem(name : string, size:any){
    if(size ==0){
      size = 'L';
    }else if(size ==1){
      size = 'M';
    }else{
      size = 'S';
    }
    // console.log('Name:', name, 'Size:', size);
    this.dataService.clearItemCookies(name, size);
    this.setData();
  }

}
