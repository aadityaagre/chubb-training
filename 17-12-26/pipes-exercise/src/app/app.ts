import { Component, signal } from '@angular/core';
import { DiscountPipe } from './discount-pipe';
import { GradePipe } from './grade-pipe';
import { FileSizePipe } from './file-size-pipe';

@Component({
  imports: [GradePipe, FileSizePipe, DiscountPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  grades = [92, 88, 65, 44, 2, 'abc'];

  bytes = [500, 1024, 2048, 1048576, 1073741824];

  price = [[1000, 10], [5000, 20], [2000, 15], [8000, 25]];
}
