import { Routes } from '@angular/router';
import { AddUser } from './add-user/add-user';
import { Frontpage } from './frontpage/frontpage';
import { adminGuard } from './guards/admin.guard';
import { authGuard } from './guards/auth.guard';
import { Login } from './login/login';
import { MyProfile } from './my-profile/my-profile';

export const routes: Routes = [
  // Default route sends visitors to Login first.
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  // Admin-only routes (role 1); non-admins are redirected to /my-profile.
  { path: 'manage-users', component: Frontpage, canActivate: [adminGuard] },
  // Accessible to any logged-in user (Admin or User).
  { path: 'my-profile', component: MyProfile, canActivate: [authGuard] },
  { path: 'add-user', component: AddUser, canActivate: [adminGuard] },
  { path: 'edit-user/:id', component: AddUser, canActivate: [adminGuard] },
  // Fallback for unknown URLs.
  { path: '**', redirectTo: 'login' },
];
