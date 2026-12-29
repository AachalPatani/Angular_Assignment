import { Routes } from '@angular/router';
import { AddUser } from './add-user/add-user';
import { Frontpage } from './frontpage/frontpage';

// Application routes; AddUser component is reused for both Add and Edit User flows
export const routes: Routes = [
  { path: '', component: Frontpage }, // Manage Users list with pagination
  { path: 'add-user', component: AddUser }, // Create a new user
  { path: 'edit-user/:id', component: AddUser }, // Edit an existing user by id
];
