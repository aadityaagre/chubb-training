import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { ticketsResolver } from './tickets-resolver';
import { summaryResolver } from './summary-resolver';
import { detailsResolver } from './details-resolver';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', loadComponent: () => import('./home/home').then(m => m.Home) },
    { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) },
    {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
        children: [
            { path: '', redirectTo: '/dashboard/tickets', pathMatch: 'full' },
            {
                path: 'tickets',
                loadComponent: () => import('./tickets/tickets').then(m => m.Tickets),
                resolve: {tickets: ticketsResolver}
            },
            {
                path: 'summary',
                loadComponent: () => import('./summary/summary').then(m => m.Summary),
                resolve: {summary: summaryResolver}
            },
            {
                path: 'details/:id',
                loadComponent: () => import('./ticket-details/ticket-details').then(m => m.TicketDetails),
                resolve: {ticket: detailsResolver}
            }
        ],
        canActivate: [authGuard]
    },
    { path: 'admin', loadComponent: () => import('./admin/admin').then(m => m.Admin) }
];
