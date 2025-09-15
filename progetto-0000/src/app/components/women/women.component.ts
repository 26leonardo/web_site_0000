import { Component,OnInit } from '@angular/core';
import { ItemsService } from '../../services/items.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-women',
  templateUrl: './women.component.html',
  styleUrl: './women.component.css'
})

export class WomenComponent implements OnInit{
  url = 'http://localhost:3000/';
  names: any=[];
  urls: any=[];
  seeBack: any = [];
  selectedCloth: string = '';

  sweat1: any=[];
  sweat2: any=[];
  sweat3: any=[];
  shirt1: any=[];
  shirt2: any=[];
  types:any=["sweat1","sweat2","sweat3","shirt1","shirt2"];

  constructor(private dataService:ItemsService,
    private router: Router) { }

  ngOnInit(){
    this.dataService.getUrlHomeMF().subscribe((data: any) => {
      if(!data){ 
        console.error('No data found');
      } else {
        // console.table(data);
        for(let i = 0; i < data.length; i++){
          this.names.push(data[i].name);
            this.urls.push(data[i].images);
            this.seeBack.push(false);
            if(i<3){
              this.sweat1.push(data[i].name);
            }else if(i<6){
              this.sweat2.push(data[i].name);
            }else if(i<9){
              this.sweat3.push(data[i].name);
            }else if(i<11){
              this.shirt1.push(data[i].name);
            }else{
              this.shirt2.push(data[i].name);
            }
        }
        // console.table("sweat1: ", this.sweat1);
        // console.table("sweat2: ", this.sweat2);
        // console.table("sweat3: ", this.sweat3);
        // console.table("shirt1: ", this.shirt1);
        // console.table("shirt2: ", this.shirt2);
        // console.table("names: ", this.names);
        // console.table("urls: ", this.urls);
      }
    });
  }
  getCurrentPath() {
    const currentPath = this.router.url;
    // console.log('Current path:', currentPath);
    return currentPath;
  }
  showRouterOutlet(): boolean{
    if (this.getCurrentPath() == '/0000/women'){
      return false;
    }else{
      return true;
    }
  }

  takeName(name:any){
    // console.log("name",name);
    this.selectedCloth = name;
  }

}
