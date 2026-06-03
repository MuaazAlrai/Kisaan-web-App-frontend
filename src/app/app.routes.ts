import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/auth/register/register').then(m => m.RegisterComponent)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'kisan',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/kisan/kisan-list/kisan-list').then(m => m.KisanListComponent)
  },
  {
    path: 'kisan/add',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/kisan/kisan-form/kisan-form').then(m => m.KisanFormComponent)
  },
  {
    path: 'kisan/edit/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/kisan/kisan-form/kisan-form').then(m => m.KisanFormComponent)
  },
  {
    path: 'fasal',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/fasal/fasal-list/fasal-list').then(m => m.FasalListComponent)
  },
  {
    path: 'fasal/add',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/fasal/fasal-form/fasal-form').then(m => m.FasalFormComponent)
  },
  {
    path: 'fasal/edit/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/fasal/fasal-form/fasal-form').then(m => m.FasalFormComponent)
  },
  {
    path: 'ozar',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/ozar/ozar-list/ozar-list').then(m => m.OzarListComponent)
  },
  {
    path: 'ozar/add',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/ozar/ozar-form/ozar-form').then(m => m.OzarFormComponent)
  },
  {
    path: 'ozar/edit/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/ozar/ozar-form/ozar-form').then(m => m.OzarFormComponent)
  },
  {
    path: 'zameen',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/zameen/zameen-list/zameen-list').then(m => m.ZameenListComponent)
  },
  {
    path: 'zameen/add',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/zameen/zameen-form/zameen-form').then(m => m.ZameenFormComponent)
  },
  { path: '**', redirectTo: 'dashboard' }
];