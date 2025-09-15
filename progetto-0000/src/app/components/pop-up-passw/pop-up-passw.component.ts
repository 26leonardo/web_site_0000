import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

export interface DialogData {
  name: string;
  email: string;
  password: string;
  notValidPassw: boolean;
}

@Component({
  selector: 'app-pop-up-passw',
  templateUrl: './pop-up-passw.component.html',
  styleUrl: './pop-up-passw.component.css'
})
export class PopUpPasswComponent {
  constructor(
    public dialogRef: MatDialogRef<PopUpPasswComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
    ,private auth: AuthService,private router: Router) {}

  onNoClick(): void {
    this.data.notValidPassw = false
    this.dialogRef.close(this.data.notValidPassw);
  }

  cancelAccount() {
    this.auth.deleteAccount(this.data.email, this.data.password).subscribe((res: any) => {
      console.log("res =",res);
      if (res){
        this.router.navigate(['/0000/home']);
        this.data.notValidPassw = false;
      }else{
        this.data.notValidPassw = true;
        setTimeout(() => {
          this.data.notValidPassw = false;
        }, 5000);
      }
    });
  }
}
