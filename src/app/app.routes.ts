import { Routes } from '@angular/router';
import { AddUser } from './add-user/add-user';
import { Frontpage } from './frontpage/frontpage';

export const routes: Routes = [
  { path: '', component: Frontpage },
  { path: 'add-user', component: AddUser },
  { path: 'edit-user/:id', component: AddUser },
];
