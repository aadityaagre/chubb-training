import { Component, inject } from '@angular/core';
import { CartService } from '../cart-service';
import { ProductsRepository } from '../products-repository';

@Component({
  imports: [],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  productsRepo: ProductsRepository = inject(ProductsRepository);
  cartService: CartService = inject(CartService);

  cartItems = this.cartService.getCartItems();
  
  total: number = 0;

  constructor() {
    for(const cartItem of this.cartItems) {
      this.total += this.productsRepo.getProduct(cartItem[0]).discountedPrice * cartItem[1];
    }
  }

  resetCart() {
    this.cartService.clearCart();
    this.total = 0;
  }
}
