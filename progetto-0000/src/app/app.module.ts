import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

//Moduls
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { AppRoutingModule } from './app-routing.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio'; 
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatListModule} from '@angular/material/list';
import { HttpClientModule } from '@angular/common/http';
import {MatTableModule} from '@angular/material/table';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatTreeModule} from '@angular/material/tree';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatStepperModule} from '@angular/material/stepper';
import {MatDialogModule} from '@angular/material/dialog';
import {MatBadgeModule} from '@angular/material/badge';
import {MatPaginatorModule} from '@angular/material/paginator';
//Components
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RegisterComponent } from './components/register/register.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { WomenComponent } from './components/women/women.component';
import { PayComponent } from './components/pay/pay.component';
import { MenComponent } from './components/men/men.component';
import { HomeComponent } from './components/home/home.component';
import { AmministratorComponent } from './components/amministrator/amministrator.component';
import { ShoppingKartComponent } from './components/shopping-kart/shopping-kart.component';
import { SnackBarComponent } from './components/snack-bar/snack-bar.component';
import { UserHomeComponent } from './components/user-home/user-home.component';
import { SnackBarAccessComponent } from './components/snack-bar-access/snack-bar-access.component';
import { ClothComponent } from './components/cloth/cloth.component';
import { AccessoriesComponent } from './components/accessories/accessories.component';
import {MatCardModule} from '@angular/material/card';
import { PopUpPasswComponent } from './components/pop-up-passw/pop-up-passw.component';

//Services
import { AuthService } from './services/auth.service';
import { ItemsService } from './services/items.service';



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    RegisterComponent,
    NotFoundComponent,
    WomenComponent,
    PayComponent,
    MenComponent,
    HomeComponent,
    AmministratorComponent,
    ShoppingKartComponent,
    SnackBarComponent,
    UserHomeComponent,
    SnackBarAccessComponent,
    ClothComponent,
    AccessoriesComponent,
    PopUpPasswComponent,
    
  ],
  imports: [
    BrowserModule,
    MatDialogModule,
    AppRoutingModule,
    BrowserModule,
    AppRoutingModule,
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatIconModule,
    MatCheckboxModule,
    MatSidenavModule,
    MatListModule,
    MatToolbarModule,
    HttpClientModule,
    MatTableModule,
    MatExpansionModule,
    MatSnackBarModule,
    MatTreeModule,
    MatSlideToggleModule,
    MatTooltipModule,
    MatStepperModule,
    MatCardModule,
    MatBadgeModule,
    MatPaginatorModule
  ],
  providers: [
    provideClientHydration(),
    provideAnimationsAsync(),
    AuthService,
    ItemsService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }