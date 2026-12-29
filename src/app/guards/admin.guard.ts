import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../service/auth';

// Restricts admin-only routes: unauthenticated -> /login, non-admin -> /my-profile.
export const adminGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  // Logged-in regular users (role 2) cannot access Manage Users / Add / Edit.
  if (!auth.isAdmin()) {
    return router.createUrlTree(['/my-profile']);
  }

  return true;
};
