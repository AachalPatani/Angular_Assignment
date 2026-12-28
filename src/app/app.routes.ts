import { Routes } from '@angular/router';
import { AddUser } from './add-user/add-user';
import { Frontpage } from './frontpage/frontpage';
import { adminGuard } from './guards/admin.guard';
import { authGuard } from './guards/auth.guard';
import { Login } from './login/login';
import { MyProfile } from './my-profile/my-profile';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'manage-users', component: Frontpage, canActivate: [adminGuard] },
  { path: 'my-profile', component: MyProfile, canActivate: [authGuard] },
  { path: 'add-user', component: AddUser, canActivate: [adminGuard] },
  { path: 'edit-user/:id', component: AddUser, canActivate: [adminGuard] },
  { path: '**', redirectTo: 'login' },
];
