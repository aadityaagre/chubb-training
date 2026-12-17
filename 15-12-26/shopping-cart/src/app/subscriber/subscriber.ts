import { Component, inject, input, signal } from '@angular/core';
import { CartService } from '../cart-service';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'app-subscriber',
  styleUrl: './subscriber.css',
  templateUrl: './subscriber.html',
})
export class Subscriber {
  sno = input<number>();

  cartService = inject(CartService);

  cartCount$ = this.cartService.count$;

  subscribed = signal(false);
}
