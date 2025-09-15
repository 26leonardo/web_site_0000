import { Component, ElementRef, EventEmitter, Output } from '@angular/core';
import {NgForm} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Info } from '../register/register.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SnackBarAccessComponent } from '../snack-bar-access/snack-bar-access.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  durationInSeconds= 5;
  errorAccess: boolean = false;

  @Output() mandaDatiEvento = new EventEmitter()

  mandaDatiAccesso(){
    this.mandaDatiEvento.emit(this.authentication.isAdmin); // Access the 'nome' property from the first element of the 'cani' array
  }
  
  constructor(private authentication:AuthService, 
    private snackBar: MatSnackBar,
    private router: Router) { }

    OnInput(event: Event){
      // reset the var errorAccess
      this.errorAccess = false; 
    }

    
  openSnackBar() {
    this.snackBar.openFromComponent(SnackBarAccessComponent, {
      duration: this.durationInSeconds * 1000,
    });
  }


  onSubmit(form: NgForm){
    let userInfo: Info = form.value;
    console.log(userInfo);
    this.authentication.setAccessUser(form).subscribe(data => {
      // console.table(data);
      // console.log("ciao",this.authentication.checkAuthValidity());
      if(!data){ // user already exist
        this.openSnackBar();
        this.errorAccess = true;
          } else {
          // Navigate to the home page
          this.router.navigate(['/0000/home']);
          }
    });
  }
}
