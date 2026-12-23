import { Routes } from '@angular/router';
import { AddUser } from './add-user/add-user';

export const routes: Routes = [
  { path: '', redirectTo: 'add-user', pathMatch: 'full' },
  { path: 'add-user', component: AddUser },
];
