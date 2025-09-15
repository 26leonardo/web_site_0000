import {  Component, OnInit, ViewChild } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ItemsService } from '../../services/items.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-amministrator',
  templateUrl: './amministrator.component.html',
  styleUrl: './amministrator.component.css'
})
export class AmministratorComponent {//implements OnInit

  @ViewChild('popUpElement') ref:any;

  openDialog() {
    this.dialog.open(this.ref);
  }
  onSubmit(registerform : any){
    let number = parseFloat(registerform.value.price);
    if (!isNaN(number)){
      this.users.setElement(registerform.value.name, number, registerform.value.type).subscribe((data: any) => {
      if (!data){
        console.log('Error in setting element');
      }else{
        console.log(data);
        this.dialog.closeAll();
        this.onClickStorage();
      }
    });
    }else{
      console.log('you must insert a number');
    }
    
  }
  
  boolUserReq: boolean = false;
  displayedColumnsUsers: string[] = ['name', 'surname', 'gender', 'email', 'cellular', 'country','delete'];
  dataSourceUsers: any;

  boolUserStorage: boolean = false;
  displayedColumnsStorage: string[] = ['name', 'quantityL', 'quantityM', 'quantityS', 'price'];
  dataSourceStorage: any;
  // dataUsers: any = [];

  boolUserOrders: boolean = false;
  displayedColumnsOrders: string[] = ['email', 'spent', 'items', 'data'];
  dataSourceOrders: any;

  @ViewChild('paginator1') paginator: MatPaginator | undefined;
  @ViewChild(MatSort) sort: MatSort | undefined;

  @ViewChild('paginator2') paginator2: MatPaginator | undefined;
  @ViewChild(MatSort) sort2: MatSort | undefined;

  @ViewChild('paginator3') paginator3: MatPaginator | undefined;
  @ViewChild(MatSort) sort3: MatSort | undefined;

  constructor(private users:AuthService, private dataService:ItemsService,public dialog: MatDialog) { }

  onInput(event: any, size: string, nameCloth: string){
    console.log(event.data, size, nameCloth);
    if (event.data == '$' ){
      let number = parseFloat(event.target.value);
      if (!isNaN(number)) {
        if(size == 'quantityM'){
          size = 'M';
        }else if(size == 'quantityL'){
          size = 'L';
        }else if(size == 'quantityS'){
          size = 'S';
        }else{
          console.log('Error in setting quantity');
        }
        this.users.setQuantity(number,size, nameCloth).subscribe((data: any) => {
          console.log(data);
          if (data){
            console.log('Quantity set');
            this.onClickStorage();
          }else{
            console.log('Error in setting quantity');
          }
        });
      }else{
        console.log('you must insert a number')
      }
    }
  }


  onClickOrders(): void {
    this.users.getOrders().subscribe((data: any) => {
      if (data == null){
        this.dataSourceOrders = [{email: 'err no orders', spent: '', items: '', data: ''}];
      }else{
        console.table(data);
        this.dataSourceOrders = new MatTableDataSource(data);
        this.dataSourceOrders.paginator = this.paginator3;
        this.dataSourceOrders.sort = this.sort3;
      }
    })
        this.boolUserOrders = true;
  }
  onClickStorage(): void {
    this.dataService.getStorage().subscribe((data: any) => {
      if (data == null){
        this.dataSourceStorage = [{name: 'err no cloth', quantityL: '', quantityM: '', quantityS: '', price: ''}];
      }else{
        console.table(data);
        this.dataSourceStorage = new MatTableDataSource(data);
        this.dataSourceStorage.paginator = this.paginator2;
        this.dataSourceStorage.sort = this.sort2;
        
      }
    })
    this.boolUserStorage = true;
  }

  onClickUser(){ 
    this.users.getUsers().subscribe((data: any) => {
      
      if (data == null){
        this.dataSourceUsers = [{name: 'err no users', surname: '', 
        gender: '', email: '', cellular: 0, country: ''}];
      }else{
        console.table(data[0]);
        this.dataSourceUsers = new MatTableDataSource(data[0]);
        this.dataSourceUsers.paginator = this.paginator;
        this.dataSourceUsers.sort = this.sort;
        // this.dataSource = data[0];
        
      }
    })
    this.boolUserReq = true;
  }

  deleteUser(element :any){
    this.users.deleteRegistrationUser(element.email).subscribe((data: any) => {
      if (data == false){
        console.log('Error in deleting user');
      }else{
        console.log(data);
        this.onClickUser();
      }
    })
  }
  
  
}
