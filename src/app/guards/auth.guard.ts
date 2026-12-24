import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
//CanActivateFn: Angular's functional route guard type. Returning true lets the user open the route; returning a UrlTree redirects them instead
import { Auth } from '../service/auth';

export const authGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);//Gets the Auth service and Angular Router inside the guard function.

  if (auth.isLoggedIn()) {
    return true;
  }

  return router.createUrlTree(['/login']);//Cleanly redirects unauthenticated users to /login before the protected page even loads.
};
