import { Component, OnInit } from '@angular/core';
import { ItemsService } from '../../services/items.service';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, Validators } from '@angular/forms';


@Component({
  selector: 'app-pay',
  templateUrl: './pay.component.html',
  styleUrl: './pay.component.css'
})
export class PayComponent implements OnInit{
  total = 0;
  itemsNames :string[] = [];
  name = '';
  surname = '';
  constructor(private dataService: ItemsService, 
    private authService: AuthService,
    private _formBuilder: FormBuilder){}
  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });
  isEditable = false;

  ngOnInit(): void {
    this.total =this.dataService.getShoppingKartCost();
    console.log('Total:', this.total);
    this.itemsNames = this.dataService.getShoppingKartNameItems();
    console.log('Items:', this.itemsNames);
    this.authService.getdataUser().subscribe((res: any) => {
      if(res === null){
        console.log('No access found');
      }else{
        console.log(res);
        this.name = res.name;
        this.surname = res.surname;
      }
      
    });
  }

  pay(){
    this.dataService.payDeleteElements().subscribe((res: any) => {
      console.log(res);
    });
    this.authService.addToOrders(this.itemsNames, this.total).subscribe((res: any) => {
      console.log(res);
    });
    this.dataService.clearAuthData();
  }
}
