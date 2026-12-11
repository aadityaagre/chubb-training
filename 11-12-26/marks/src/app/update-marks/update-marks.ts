import { Component, input, output } from '@angular/core';
import { Marks } from '../app';

@Component({
  imports: [],
  selector: 'app-update-marks',
  styleUrl: './update-marks.css',
  templateUrl: './update-marks.html',
})
export class UpdateMarks {
  marks = input<Marks>({
    mathematics: 0,
    science: 0,
    english: 0
  });

  marksChanged = output<Marks>();

  incMarks(subject: 'mathematics' | 'science' | 'english') {
    const newMarks: Marks = { ...this.marks()};
    newMarks[subject] = Math.min(100, newMarks[subject] + 1);
    this.marksChanged.emit(newMarks);
  }
  
  decMarks(subject: 'mathematics' | 'science' | 'english') {
    const newMarks: Marks = { ...this.marks()};
    newMarks[subject] = Math.max(0, newMarks[subject] - 1);
    this.marksChanged.emit(newMarks);
  }

  updateMarks(subject: 'mathematics' | 'science' | 'english', event: Event) {
    const newMarks: Marks = { ...this.marks()};
    const target = event.target as HTMLInputElement;
    const value = target.value;
    let temp = typeof value === 'string' ? parseInt(value, 10) : value;
    temp = isNaN(temp) ? 0 : temp;
    if(temp < 0) temp = 0;
    if(temp > 100) temp = 100;
    newMarks[subject] = temp;
    target.value = temp.toString();
    this.marksChanged.emit(newMarks);
  }

}
