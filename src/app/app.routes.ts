import { Routes } from '@angular/router';
import { authGuard } from './features/map/core/auth/guards/auth.guard';
import { guestGuard } from './features/map/core/auth/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./features/map/components/default/default').then((m) => m.Default),
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/components/login-modal/login-modal').then((m) => m.LoginModal),
  },
];