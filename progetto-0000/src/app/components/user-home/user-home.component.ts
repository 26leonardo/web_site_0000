import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { PopUpPasswComponent } from '../pop-up-passw/pop-up-passw.component';
import { Router } from '@angular/router';
@Component({
  selector: 'app-user-home',
  templateUrl: './user-home.component.html',
  styleUrl: './user-home.component.css'
})
export class UserHomeComponent implements OnInit{
  name : string = '';
  email : string = '';
  surname : string = '';
  gender : string = '';
  cellular : string = '';
  country : string = '';

  notValidPassw: boolean = false;

  constructor(private auth: AuthService,public dialog: MatDialog,private router: Router) { }

  openDialog(): void {
    const dialogRef = this.dialog.open(PopUpPasswComponent, {
      width: '250px',
      data: {name: this.name, email:this.email, password:"", notValidPassw: this.notValidPassw}
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      if(!result){
        this.notValidPassw = true;
        setTimeout(() => {
        this.notValidPassw = false;
      }, 5000);
      
      }
      
    });
  }

  ngOnInit(): void {
    this.auth.getdataUser().subscribe((res: any) => {
      if (res == null) {
        console.log('You are not logged in');
      }
      console.table(res);
      this.name = res.name;
      this.email = res.email;
      this.surname = res.surname;
      this.gender = res.gender;
      this.cellular = res.cellular;
      this.country = res.country;
      
    });
  }
  isLoggedIn() {
    return this.auth.checkAuthValidity();
  }

}
