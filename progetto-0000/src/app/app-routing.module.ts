import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { MenComponent } from './components/men/men.component';
import { WomenComponent } from './components/women/women.component';
import { PayComponent } from './components/pay/pay.component';
import { HomeComponent } from './components/home/home.component';
import { AmministratorComponent } from './components/amministrator/amministrator.component';
import { ShoppingKartComponent } from './components/shopping-kart/shopping-kart.component';
import { UserHomeComponent } from './components/user-home/user-home.component';
import { ClothComponent } from './components/cloth/cloth.component';
import { AccessoriesComponent } from './components/accessories/accessories.component';

import { AuthUserGuard } from './guard/auth-user.guard';
import { AuthAdminGuard } from './guard/auth-admin.guard';

const routes: Routes = [
  { path: '', pathMatch:'full', redirectTo: '/0000'},
  { path: '0000', component: DashboardComponent, children:[
    {path: '', redirectTo: '/0000/home', pathMatch:'full'}, //if you are on 0000 you see home
    {path: 'home', component: HomeComponent},
    {path: 'login', component: LoginComponent},
    {path: 'men', component: MenComponent,children:[
      {path:'idCloth', component: ClothComponent, children:[{path:':idCloth', component: ClothComponent}]}
    ]},
    {path: 'women', component: WomenComponent,children:[
      {path:'idCloth', component: ClothComponent, children:[{path:':idCloth', component: ClothComponent}]}
    ]},
    {path: 'accessories', component: AccessoriesComponent ,children:[
      {path:'idCloth', component: ClothComponent, children:[{path:':idCloth', component: ClothComponent}]}
    ]},
    {path: 'register', component: RegisterComponent},
    {path: 'shopping-kart', component: ShoppingKartComponent}, 
    {path: 'pay', component: PayComponent , canActivate:[AuthUserGuard]}, 
    {path: 'userHome', component: UserHomeComponent , canActivate:[AuthUserGuard]},
    {path: 'adminHome', component: AmministratorComponent, canActivate:[AuthUserGuard, AuthAdminGuard]},
  ]},
    // {path: '', component: },
  { path: 'login', pathMatch:'full', redirectTo: '/0000/login'},
  { path: 'register', pathMatch:'full', redirectTo: '/0000/register'},
  { path: 'men', pathMatch:'full', redirectTo: '/0000/men' },
  { path: 'women', pathMatch:'full', redirectTo: '/0000/women' },
  { path: 'accessories', pathMatch:'full', redirectTo: '/0000/accessories' },
  { path: 'home', pathMatch:'full', redirectTo: '/0000/home'},
  { path: 'userHome', pathMatch:'full', redirectTo: '/0000/userHome'},
  { path: 'shopping-kart', pathMatch:'full', redirectTo: '/0000/shopping-kart'},
  { path: '404', component: NotFoundComponent},
  { path: '**', redirectTo: '/404'},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
