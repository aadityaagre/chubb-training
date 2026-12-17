import { Routes } from '@angular/router';
import { ProductsList } from './products-list/products-list';
import { ProductDetails } from './product-details/product-details';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
    { path: 'products', component: ProductsList },
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    { path: 'product/:id', component: ProductDetails },
    { path: 'not-found', component: NotFound },
    { path: '**', redirectTo: 'not-found', pathMatch: 'full' }
];
