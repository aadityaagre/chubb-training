import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private httpClient = inject(HttpClient);

  sendRequest() {
    this.httpClient.get('https://jsonplaceholder.typicode.com/users')
      .subscribe({
        next: data => console.log(data),
        error: error => console.error(error)
      });
  }
}