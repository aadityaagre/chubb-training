import { Component } from '@angular/core';
import { Addresses } from './addresses/addresses';

@Component({
  imports: [Addresses],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
