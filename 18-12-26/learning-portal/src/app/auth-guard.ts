import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';
import { inject } from '@angular/core/primitives/di';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if(auth.isLoggedIn()) {
    return true;
  } else {
    return router.createUrlTree(['/login'], {
      queryParams: {
        redirectTo: '/dashboard'
      }
    });
  }
};
