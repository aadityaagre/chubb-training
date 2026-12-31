import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-employees',
  styleUrl: './employees.css',
  templateUrl: './employees.html',
})
export class Employees {
  client = inject(HttpClient);

  employees = signal<Employee[]>([]);

  employeeForm = new FormGroup({
    name: new FormControl('', Validators.required),
    department: new FormControl('', Validators.required),
    salary: new FormControl(0, Validators.required)
  });

  loadEmployees() {
    this.client.get<Employee[]>('http://localhost:5011/api/employees').subscribe(data => {
      this.employees.set(data);
    });
  }

  removeEmployee(id: number) {
    this.client.delete(`http://localhost:5011/api/employees/${id}`).subscribe(() => {
      this.employees.update(employees => employees.filter(employee => employee.id !== id));
    });
  }

  createEmployee() {
    if(this.employeeForm.valid) {
      this.client.post<Employee>('http://localhost:5011/api/employees', this.employeeForm.value).subscribe(employee => {
        this.employees.update(employees => [...employees, employee]);
        this.employeeForm.reset({ name: '', department: '', salary: 0 });
      });
    }
  }
}
