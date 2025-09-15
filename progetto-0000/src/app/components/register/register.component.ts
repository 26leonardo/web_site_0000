import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../snack-bar/snack-bar.component';
import { Router } from '@angular/router';

export interface Info {
  name: string;
  surname: string,
  gender: string,
  email: string,
  password: string,
  cellular: number,
  country: string
}


@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {
  optionCountry = ['Italy', 'Germany', 'France', 'Spain'
  , 'Portugal', 'Greece', 'Netherlands', 'Belgium', 'Austria'
  , 'Switzerland', 'Poland', 'Czech Republic', 'Sweden'
  , 'Denmark', 'Finland', 'Norway', 'Ireland', 'United Kingdom'
  , 'Romania', 'Hungary', 'Slovakia', 'Croatia', 'Bulgaria'
  , 'Greece', 'Slovenia', 'Lithuania', 'Latvia', 'Estonia'
  , 'Cyprus', 'Luxembourg', 'Malta', 'Iceland', 'Liechtenstein'
  , 'Monaco', 'San Marino', 'Vatican City', 'Andorra', 'Gibraltar'
  , 'Faroe Islands', 'Greenland','--Other--'];

  isAlredyRegister = false;

  durationInSeconds = 5;

  constructor(private authentication:AuthService, 
    private snackBar: MatSnackBar,
    private router: Router) { }

  
  openSnackBar() {
    this.snackBar.openFromComponent(SnackBarComponent, {
      duration: this.durationInSeconds * 1000,
    });
  }

  OnInput(event: Event){
    // reset the var isAlredyRegister
    this.isAlredyRegister = false; 
  }

  onSubmit(form: NgForm){
    let userInfo: Info = form.value;
    console.log(userInfo);
    this.authentication.setRegisterUser(form).subscribe(data => {
          // console.table(data);
          if(!data){ // user already exist
            this.openSnackBar();
            this.isAlredyRegister = true; 
              } else {
              // Navigate to the home page
              this.router.navigate(['/0000/home']);
              }
        });
  }
}


