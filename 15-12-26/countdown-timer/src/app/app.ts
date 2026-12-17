import { Component, signal } from '@angular/core';
import { interval } from 'rxjs/internal/observable/interval';
import { Subscription } from 'rxjs/internal/Subscription';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [DecimalPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  counter = signal(120);

  subscription?: Subscription;

  status = signal('stopped');

  floor = Math.floor;

  startTimer() {
    this.status.set('running');
    this.subscription = interval(1000).subscribe(() => {
      this.counter.update(value => {
        if(value > 1) {
          return value - 1;
        } else {
          this.stopTimer();
          return 0;
        }
      });
    });
  }

  stopTimer() {
    this.subscription?.unsubscribe();
    this.status.set('stopped');
  }

  resetTimer() {
    this.stopTimer();
    this.counter.set(120);
  }

  ngOnDestroy() {
    this.stopTimer();
  }
}
