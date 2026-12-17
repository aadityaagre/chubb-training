import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  rating: number;
}

@Component({
  imports: [RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  products: Product[] = [
    { id: 101, name: 'Laptop', price: 55000, description: 'High performance laptop', category: 'Electronics', stock: 10, rating: 4.5 },
    { id: 102, name: 'Smartphone', price: 25000, description: 'Latest model smartphone', category: 'Electronics', stock: 20, rating: 4.2 },
    { id: 103, name: 'Monitor', price: 12000, description: 'Full HD monitor', category: 'Electronics', stock: 15, rating: 4.0 },
    { id: 104, name: 'Keyboard', price: 1500, description: 'Mechanical keyboard', category: 'Electronics', stock: 30, rating: 4.3 },
    { id: 105, name: 'Mouse', price: 800, description: 'Wireless mouse', category: 'Electronics', stock: 25, rating: 4.1 }
  ];

  requiredId: number = parseInt(this.activatedRoute.snapshot.paramMap.get('id') || '0', 10);
  filteredProducts: Product[] = this.products.filter(p => p.id === this.requiredId);
  product: Product = {
    id: 0,
    name: '',
    price: 0,
    description: '',
    category: '',
    stock: 0,
    rating: 0
  };

  constructor() {
    if (this.filteredProducts.length > 0) {
      this.product = this.filteredProducts[0];
    } else {
      this.router.navigate(['/not-found']);
    }
  }
}
