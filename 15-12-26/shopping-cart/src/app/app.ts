import { Component } from '@angular/core';
import { Subscriber } from './subscriber/subscriber';
import { Cart } from './cart/cart';

@Component({
  imports: [Cart, Subscriber],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
