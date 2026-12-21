import { Routes } from '@angular/router';
import { authChildGuard, authGuard } from './core/guards/auth.guard';
import { noAuthChildGuard, noAuthGuard } from './core/guards/noauth.guard';
import {
  permissionGuard,
  permissionGuardChild,
} from './core/guards/permission.guard';

const noAuthGuards = {
  canActivate: [noAuthGuard],
  canActivateChild: [noAuthChildGuard],
};

export const routes: Routes = [
  {
    path: '',

    canActivate: [authGuard, permissionGuard],
    canActivateChild: [authChildGuard, permissionGuardChild],

    loadComponent: () =>
      import('./shared/layout/app-layout/app-layout.component').then(
        (m) => m.AppLayoutComponent,
      ),

    children: [




      {
        path: '',
        pathMatch: 'full',
        data: { permissions: ['users:crud'] },
        loadComponent: () =>
          import('./pages/dashboard/user/user.component').then(
            (m) => m.UserManagementComponent,
          ),
        title: 'Gestion des utilisateurs',
      },


    ],
  },

  {
    ...noAuthGuards,
    path: 'signin',
    loadComponent: () =>
      import('./pages/auth-pages/sign-in/sign-in.component').then(
        (m) => m.SignInComponent,
      ),
    title: 'Sign In',
  },

  {
    ...noAuthGuards,
    path: '**',
    loadComponent: () =>
      import('./pages/other-page/not-found/not-found.component').then(
        (m) => m.NotFoundComponent,
      ),
    title: 'Not Found',
  },
];
