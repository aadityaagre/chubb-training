import { Component } from '@angular/core';
import { SubjectDemo } from './subject-demo/subject-demo';

@Component({
  imports: [SubjectDemo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
