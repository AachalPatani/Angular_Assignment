import { Routes } from '@angular/router';
import { Home } from './home/home';
import { LoginPg } from './login-pg/login-pg';
import { Contactus } from './contactus/contactus';
import { RegisterPg } from './register-pg/register-pg';
import { Pagenotfound } from './pagenotfound/pagenotfound';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: LoginPg },
  { path: 'contactus', component: Contactus },
  { path: 'register', component: RegisterPg },
  { path: '**',component:Pagenotfound },
];
