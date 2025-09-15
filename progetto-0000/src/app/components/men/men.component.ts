import { Component,OnInit } from '@angular/core';
import { ItemsService } from '../../services/items.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-men',
  templateUrl: './men.component.html',
  styleUrl: './men.component.css'
})
export class MenComponent implements OnInit{
  url = 'http://localhost:3000/';
  names: any=[];
  urls: any=[];
  seeBack: any = [];
  sweat1: any=[];
  sweat2: any=[];
  sweat3: any=[];
  shirt1: any=[];
  shirt2: any=[];
  types:any=["sweat1","sweat2","sweat3","shirt1","shirt2"];

  selectedCloth: string = '';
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
        }
    });
  }
  getCurrentPath() {
    const currentPath = this.router.url;
    // console.log('Current path:', currentPath);
    return currentPath;
  }
  showRouterOutlet(): boolean{
    if (this.getCurrentPath() == '/0000/men'){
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
