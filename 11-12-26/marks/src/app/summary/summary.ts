import { Component, input} from '@angular/core';
import { Marks } from '../app';

@Component({
  imports: [],
  selector: 'app-summary',
  styleUrl: './summary.css',
  templateUrl: './summary.html',
})
export class Summary {
  name = input<string>('');

  marks = input<Marks>({
    mathematics: 0,
    science: 0,
    english: 0
  });
}
