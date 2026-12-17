import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  students = [
    { name: 'Rahul', marks: 85 },
    { name: 'Priya', marks: 72 },
    { name: 'David', marks: 45 },
    { name: 'Sneha', marks: 30 },
    { name: 'Arjun', marks: 95 }
  ];

  products = [
    { id: 101, name: 'Laptop', stock: 10 },
    { id: 102, name: 'Mouse', stock: 0 },
    { id: 103, name: 'Keyboard', stock: 3 },
    { id: 104, name: 'Monitor', stock: 15 }
  ];

  day: number | undefined;

  updateDay(newDay: number): void {
    this.day = newDay;
  }

  cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];
  visible = true;

  toggleVisibility(): void {
    this.visible = !this.visible;
  }

  deleteCity(name: string): void {
    this.cities = this.cities.filter(city => city !== name);
  }

  clearAllCities(): void {
    this.cities = [];
  }
}
