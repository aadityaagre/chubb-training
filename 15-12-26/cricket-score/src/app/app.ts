import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  imports: [AsyncPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  scoreSubject = new BehaviorSubject<number>(0);

  score$ = this.scoreSubject.asObservable();

  subscribed: boolean[] = [false, false];

  increaseScore(amount: number) {
    this.scoreSubject.next(this.scoreSubject.value + amount);
  }

  resetScore() {
    this.scoreSubject.next(0);
  }
 
  subscribe(index: number) {
    this.subscribed[index] = true;
  }
}
