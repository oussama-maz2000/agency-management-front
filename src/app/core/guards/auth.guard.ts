import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { AuthFacade } from '../facade/auth.facade';

/* export const authGuard: CanActivateFn = () => {
    const store = inject(Store<State>)
    const isAuthenticated = store.selectSignal(selectAuthProp('isAuthenticated'))
    const router = inject(Router);
    if (!isAuthenticated()) {
        router.navigateByUrl('/signin');
        return false;
    }
    return true;
} */

export const authGuard: CanActivateFn = () => {
  const authFacade = inject(AuthFacade);
  const router = inject(Router);

  return authFacade.init().valid ? true : router.createUrlTree(['/signin']);
};
export const authChildGuard: CanActivateChildFn = (...args) =>
  authGuard(...args);
