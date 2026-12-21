import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateChildFn,
  CanActivateFn,
  Router,
  UrlTree,
} from '@angular/router';
import { AuthorizationService } from '../services/authorization.service';
import { RouteAccess } from '../utils/role-permissions.export';

function hasRoutePermission(route: ActivatedRouteSnapshot): boolean | UrlTree {
  const authorizationService = inject(AuthorizationService);
  const router = inject(Router);
  const access = route.data as RouteAccess;
  const permissions = access.permissions ?? [];
  const match = access.match ?? 'all';
  if (permissions.length === 0) {
    return true;
  }
  const allowed =
    match === 'all'
      ? authorizationService.canAll(permissions)
      : authorizationService.canAny(permissions);
  return allowed || router.createUrlTree(['/forbidden']);
}

export const permissionGuard: CanActivateFn = (route) =>
  hasRoutePermission(route);

export const permissionGuardChild: CanActivateChildFn = (route) =>
  hasRoutePermission(route);
