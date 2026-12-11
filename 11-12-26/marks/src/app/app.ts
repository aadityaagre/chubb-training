import { Component } from '@angular/core';
import { Summary } from './summary/summary';
import { UpdateMarks } from './update-marks/update-marks';

export interface Marks {
  mathematics: number;
  science: number;
  english: number;
}

@Component({
  imports: [Summary, UpdateMarks],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  marks: Marks = {
    mathematics: 75,
    science: 80,
    english: 85
  }

  name = 'Arjun Kumar'

  updateMarks(newMarks: Marks) {
    this.marks = newMarks;
  }
}
