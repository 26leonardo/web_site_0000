import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot} from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class AuthUserGuard implements CanActivate {

constructor(private auth: AuthService, private alternativeRoute : Router) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot) {
    if (this.auth.checkAuthValidity()){
      return true;
    } else {
      this.alternativeRoute.navigate(['/login']);
      return false;
    }
  }
  
}
