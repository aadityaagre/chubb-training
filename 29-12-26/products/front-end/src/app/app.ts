import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Product {
  id: number;
  name: string;
  description: string;
  thumbnail: string;
  image: string;
}

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  client = inject(HttpClient);

  products = signal<Product[]>([]);

  ngOnInit() {
    this.client.get<Product[]>('http://localhost:5126/api/products').subscribe(products => {
      this.products.set(products);
    });
  }
}
