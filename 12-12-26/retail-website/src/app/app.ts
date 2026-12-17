import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive, Router, isActive } from '@angular/router';
import { CartService } from './cart-service';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  router: Router = inject(Router);
  cartService: CartService = inject(CartService);
  cartActive = isActive('/cart', this.router);

  search(event: Event) {
    const target = event.target as HTMLInputElement;
    const searchTerm = target.value;
    target.value = '';
    this.router.navigate(['/products', searchTerm]);
  }
}
