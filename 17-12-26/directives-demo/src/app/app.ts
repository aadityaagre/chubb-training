import { Component } from '@angular/core';
import { Highlight } from './highlight';
import { ChangeFont } from './change-font';

@Component({
  selector: 'app-root',
  imports: [Highlight, ChangeFont],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}