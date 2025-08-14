import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { EmployeeComponent } from './employee/employee.component';
import { LoginComponent } from './login/login.component';
import { PipesdemoComponent } from './pipesdemo/pipesdemo.component';
import { ContactComponent } from './contact/contact.component';
import { DetailsComponent } from './details/details.component';
import { AboutusComponent } from './aboutus/aboutus.component';

export const routes: Routes = [
    {path: '',component:HomeComponent},
    {path:'emp',component:EmployeeComponent},
    {path:'login',component:LoginComponent},
    {path:'pipes',component:PipesdemoComponent},
    {path:'contact',component:ContactComponent},
    {path:'det',component:DetailsComponent},
    {path:'about',component:AboutusComponent}
];
