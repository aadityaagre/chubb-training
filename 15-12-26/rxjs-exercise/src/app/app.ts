import { Component } from '@angular/core';
import { interval, of } from 'rxjs';
import { map, filter, take } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  observable1 = of(23, 56, 33, 1, 4);
  observable2 = of(50000, 100000, 15000, 2000, 250000);

  startObservable1() {
    this.observable1.pipe(
      map(value => value ** 2)
    ).subscribe(
      value => console.log(value)
    );
  }

  startObservable2() {
    this.observable2.pipe(
      filter(value => value > 50000)
    ).subscribe(
      value => console.log(value)
    );
  }

  startObservable3() {
    interval().pipe(
      take(10)
    ).subscribe(
      value => console.log(value)
    );
  }

  startObservable4() {
    interval(1000).pipe(
      take(10),
      map(value => (value + 1) * 5)
    ).subscribe(
      value => console.log(value)
    );
  }

  startObservable5() {
    interval(1000).pipe(
      map(() => Math.floor(Math.random() * 100)),
      filter(value => value % 2 !== 0),
      map(value => value ** 2),
      take(5)
    ).subscribe(
      value => console.log(value)
    );
  }

}
