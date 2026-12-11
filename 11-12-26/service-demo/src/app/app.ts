import { Component, inject } from '@angular/core';
import { Employee } from './employee';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  employeeService = inject(Employee);
  employees = this.employeeService.getEmployees();
}