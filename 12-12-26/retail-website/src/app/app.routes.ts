import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { Products } from './products/products';
import { ContactUs } from './contact-us/contact-us';
import { Cart } from './cart/cart';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'about-us', component: AboutUs },
    { path: 'products/:search', component: Products },
    { path: 'products', component: Products },
    { path: 'contact-us', component: ContactUs },
    { path: 'cart', component: Cart }
];
