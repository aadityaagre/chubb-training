import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', loadComponent: () => import('./home/home').then(m => m.Home) },
    { path: 'employees', loadComponent: () => import('./employees/employees').then(m => m.Employees) },
    { path: 'contact-us', loadComponent: () => import('./contact-us/contact-us').then(m => m.ContactUs) },
    { path: 'page-not-found', loadComponent: () => import('./page-not-found/page-not-found').then(m => m.PageNotFound) },
    { path: '**', redirectTo: '/page-not-found' }
];
