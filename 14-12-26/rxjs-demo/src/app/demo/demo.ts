import { Component, OnDestroy, signal } from '@angular/core';
import { of, from, interval, Observable, Subscription, timer, map, filter, take, Subject } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './demo.html',
  styleUrl: './demo.css'
})
export class RxjsDemo {

  // startObservable() {

  //   let observable = new Observable<number>(subscriber => {

  //     subscriber.next(10);
  //     subscriber.next(20);
  //     subscriber.next(30);
  //     subscriber.next(40);

  //     subscriber.complete();

  //   });

  //   observable.subscribe(value => { // Youtube Subscribe Button
  //     console.log(value);
  //   });

  // }

  // startObservable() {

  //   console.log('Step 1: Creating Observable');

  //   let observable = new Observable<number>(subscriber => {

  //     console.log('Step 3: Observable started');

  //     subscriber.next(10);
  //     subscriber.next(20);
  //     subscriber.next(30);
  //     subscriber.next(40);

  //     subscriber.complete();

  //   });

  //   console.log('Step 2: Subscribing');

  //   observable.subscribe(value => {
  //     console.log('Received:', value);
  //   });

  //   console.log('Step 4: Finished');

  // }

  // startObservable() {

  //   let observable = new Observable<number>(subscriber => {

  //     // SetTimeout has TWO parameters, 
  //     // first is the callback function and 
  //     // second is the time in milliseconds 

  //     setTimeout(() => {
  //       subscriber.next(10);
  //     }, 1000); 
  //     setTimeout(() => {
  //       subscriber.next(20);
  //     }, 2000);

  //     setTimeout(() => {
  //       subscriber.next(30);
  //     }, 3000);

  //     setTimeout(() => {
  //       subscriber.next(40);
  //       subscriber.complete();
  //     }, 4000);

  //   });

  //   observable.subscribe(value => {
  //     console.log('Received:', value);
  //   });

  //   console.log('Subscription started');
  
  // }

  // startObservable() {

  //   let observable = new Observable<number>(subscriber => {

  //     subscriber.next(10);
  //     subscriber.next(20);

  //     subscriber.error('Something went wrong');

  //     subscriber.next(30);

  //     subscriber.complete();

  //   });

  //   observable.subscribe({

  //     next: value => {
  //       console.log('Received:', value);
  //     },

  //     error: err => {
  //       console.log('Error:', err);
  //     },

  //     complete: () => {
  //       console.log('Execution completed');
  //     }

  //   });

  // }

  // startObservable() {

  //   let observable = new Observable<number>(subscriber => {

  //     subscriber.next(1500);
  //     subscriber.next(1550);
  //     subscriber.next(1480);

  //     subscriber.error('Connection to server lost');

  //   });

  //   observable.subscribe({

  //     next: price => {
  //       console.log('Current stock price:', price);
  //     },

  //     error: err => {
  //       console.log('Connection failed:', err);
  //     },

  //     complete: () => {
  //       console.log('Market closed');
  //     }

  //   });

  // }

  // subscription?: Subscription;

  // startObservable() {

  //   this.stopObservable();

  //   let observable = new Observable<number>(subscriber => {

  //     let timer = setInterval(() => {

  //       let temperature = Math.floor(Math.random() * 15) + 20;

  //       subscriber.next(temperature);

  //     }, 1000);

  //     return () => {
  //       clearInterval(timer); // SetInterval, ClearInterval, SetTimeout, ClearTimeout, SetImmediate, ClearImmediate, RequestAnimationFrame, CancelAnimationFrame
  //       console.log('Sensor stopped');
  //     };

  //   });

  //   this.subscription = observable.subscribe({

  //     next: temperature => {
  //       console.log('Temperature:', temperature);
  //     },

  //     error: err => {
  //       console.log('Error:', err);
  //     },

  //     complete: () => {
  //       console.log('Completed');
  //     }

  //   });

  // }

  // stopObservable() {

  //   this.subscription?.unsubscribe();

  // }

  // counter = signal(0);

  // subscription?: Subscription;

  // startCounter() {

  //   this.subscription?.unsubscribe();

  //   this.subscription = interval(1000).subscribe(value => {

  //     this.counter.set(value + 1);

  //     console.log('Counter:', this.counter());

  //   });

  // }

  // stopCounter() {

  //   this.subscription?.unsubscribe();

  //   console.log('Subscription stopped');

  // }

  // resetCounter() {

  //   this.stopCounter();

  //   this.counter.set(0);

  // }

  // // Home (100 images)      Todays Deals   About Us   Contact Us

  // ngOnDestroy() { // Lifecycle hook called when the component is destroyed

  //   // unload all the 100 images and free up memory
  //   console.log('Component is being destroyed');

  //   this.stopCounter();

  // }

  // 
  
  // 
  
  // subscription?: Subscription;

  // startObservable() {

  //   console.log('Started');

  //   this.subscription = timer(5000).subscribe({

  //     next: value => console.log('Timer fired:', value),

  //     complete: () => console.log('Completed')

  //   });

  // }

  // stopObservable() {
  //   this.subscription?.unsubscribe();
  // }

  // subscription?: Subscription;

  // startObservable() {

  //   this.stopObservable();

  //   console.log('Started');

  //   this.subscription = timer(3000, 1000).subscribe({

  //     next: value => console.log('Timer fired:', value), // incremented by 1 every second after the initial delay of 3 seconds

  //     error: err => console.log('Error:', err),

  //     complete: () => console.log('Completed')

  //   });

  // }

  // stopObservable() {

  //   this.subscription?.unsubscribe();

  // }

  // ngOnDestroy() {

  //   this.stopObservable();

  // }

  // startObservable() {

  //   let observable = of(100, 200, 300, 400);

  //   observable.pipe( // attach operators to the observable using pipe

  //     // map(price => price + price * 0.18)
  //     filter(value => value % 2 === 0)

  //   ).subscribe(value => {

  //     console.log(value);

  //   });

  // }

  //   startObservable() {

  //   let employees = ['Rahul', 'Priya', 'David', 'Sneha'];

  //   let observable = from(employees);

  //   observable.subscribe({

  //     next: value => console.log(value),

  //     complete: () => console.log('Completed')

  //   });

  // }

  // startObservable() {
  //   interval(1000).pipe(
  //     map(value => value * 10),
  //     filter(value => value > 20),
  //     take(5)
  //   ).subscribe({
  //     next: value => console.log(value),
  //     complete: () => console.log('Completed')
  //   });
  // }

  startObservable() {

    let subject = new Subject<number>();

    subject.subscribe(value => {
      console.log('Subscriber 1:', value);
    });

    subject.next(10);
    subject.next(20);

    subject.subscribe(value => {
      console.log('Subscriber 2:', value);
    });

    subject.next(30);
    subject.next(40);

    subject.complete();

  }

}