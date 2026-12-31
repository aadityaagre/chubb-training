import { Component, inject, signal } from '@angular/core';
import { Discount } from '../discount';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  price = signal<number>(2000);
  calculated = signal<boolean>(false);

  discount = inject(Discount);

  calculateFinalPrice() {
    this.price.update(price => price - (price * this.discount.getDiscountPercentage() / 100));
    this.calculated.set(true);
  }
}
