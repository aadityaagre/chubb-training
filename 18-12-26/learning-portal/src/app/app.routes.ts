import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', loadComponent: () => import('./home/home').then(m => m.Home) },
    { path: 'courses', loadComponent: () => import('./courses/courses').then(m => m.Courses) },
    { path: 'dashboard', canActivate: [authGuard], loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) },
    { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) }
];
