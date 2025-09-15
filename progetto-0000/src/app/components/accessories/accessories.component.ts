import { Component,OnInit } from '@angular/core';
import { ItemsService } from '../../services/items.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-accessories',
  templateUrl: './accessories.component.html',
  styleUrl: './accessories.component.css'
})
export class AccessoriesComponent implements OnInit{
  url = 'http://localhost:3000/';
  names: any=[];
  urls: any=[];
  seeBack: any = [];

  selectedCloth: string = '';
  constructor(private dataService:ItemsService,
    private router: Router) { }

  ngOnInit(){
    this.dataService.getUrlHomeA().subscribe((data: any) => {
      if(!data){ 
        console.error('No data found');
        } else {
          // console.table(data);
          for(let i = 0; i < data.length; i++){
            this.names.push(data[i].name);
            this.urls.push(data[i].images);
            this.seeBack.push(false);
          }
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
    if (this.getCurrentPath() == '/0000/accessories') {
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
