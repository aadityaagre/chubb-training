import { Component, signal } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  products: Product[] = [
    { id: 101, name: 'Laptop', price: 55000, stock: 10 },
    { id: 102, name: 'Smartphone', price: 25000, stock: 3 },
    { id: 103, name: 'Keyboard', price: 1500, stock: 0 },
    { id: 104, name: 'Monitor', price: 12000, stock: 15 },
    { id: 105, name: 'Mouse', price: 800, stock: 2 }
  ];

  showProducts: boolean = true;

  category: 'electronics' | 'accessories' | 'furniture' | 'default' = 'default';
}
