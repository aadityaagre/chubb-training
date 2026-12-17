import { Component, inject } from '@angular/core';
import { CartService } from '../cart-service';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  cartService = inject(CartService);
  cartCount$ = this.cartService.count$;
}
