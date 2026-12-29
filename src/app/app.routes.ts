import { Routes } from '@angular/router';
import { Home } from './home/home';
import { LoginPg } from './login-pg/login-pg';
import { Contactus } from './contactus/contactus';
import { RegisterPg } from './register-pg/register-pg';
import { Pagenotfound } from './pagenotfound/pagenotfound';
import { Users } from './users/users';

// Application route definitions mapping URL paths to page components
export const routes: Routes = [
  { path: '', component: Home }, // Default home page
  { path: 'login', component: LoginPg }, // Reactive Login form page
  { path: 'contactus', component: Contactus }, // Reactive Contact Us form page
  { path: 'register', component: RegisterPg }, // Reactive Registration form page
  { path: 'users', component: Users }, // Users list table fetched from API
  { path: '**', component: Pagenotfound }, // Wildcard route for unknown URLs (404)
];
