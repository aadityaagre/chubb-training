import { Component, computed, inject, input } from '@angular/core';
import { ProductsRepository } from '../products-repository';
import { CartService } from '../cart-service';

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  productsRepo: ProductsRepository = inject(ProductsRepository);
  cartService: CartService = inject(CartService);

  search = input<string>();

  filteredProducts = computed(() => {
    if(this.search() !== undefined && this.search() !== '') {
      return this.productsRepo.searchProducts(this.search()!);
    } else {
      return this.productsRepo.getAllProducts();
    }
  });
}
