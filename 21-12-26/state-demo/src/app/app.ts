import { Component } from '@angular/core';
import { Library } from './library/library';

@Component({
  imports: [Library],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
