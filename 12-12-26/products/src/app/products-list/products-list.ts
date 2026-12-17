import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ProductOverview {
  id: number;
  name: string;
  price: number;
}

@Component({
  imports: [RouterLink],
  selector: 'app-products-list',
  styleUrl: './products-list.css',
  templateUrl: './products-list.html',
})
export class ProductsList {
  products: ProductOverview[] = [
    { id: 101, name: 'Laptop', price: 55000 },
    { id: 102, name: 'Smartphone', price: 25000 },
    { id: 103, name: 'Monitor', price: 12000 },
    { id: 104, name: 'Keyboard', price: 1500 },
    { id: 105, name: 'Mouse', price: 800 }
  ];
}
