import { Component, TemplateRef, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent { // implements AfterViewInit 
  @ViewChild(TemplateRef) ref: any;
  constructor(public dialog: MatDialog, private authService: AuthService,private router: Router) {}
  // accepted = false;

  // ngAfterViewInit(): void {
  //   setTimeout(() => {if(!this.accepted){this.dialog.open(this.ref);}}, 0);
  // }
  // onNoClick(): void {
  //   this.accepted = false;
  //   this.dialog.closeAll();
  //   this.router.navigate(['/404']);
  // }
  // accept(){
  //   this.accepted = true;
  //   this.authService.setConsent(this.accepted);
  //   this.dialog.closeAll();
  // }

  openDialog() {
    this.dialog.open(this.ref);
  }
  
}
