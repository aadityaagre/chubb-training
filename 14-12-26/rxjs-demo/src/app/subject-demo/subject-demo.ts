// import { Component, OnDestroy } from '@angular/core';
// import { Subject, Subscription } from 'rxjs';

// @Component({
//   selector: 'app-subject-demo',
//   imports: [],
//   templateUrl: './rxjs-subject.html',
//   styleUrl: './rxjs-subject.css'
// })
// export class SubjectDemo implements OnDestroy {

//   notifications = new Subject<string>();

//   user1?: Subscription;
//   user2?: Subscription;

//   subscribeUser1() {

//     this.user1?.unsubscribe();

//     this.user1 = this.notifications.subscribe(message => {
//       console.log('User 1:', message);
//     });

//   }

//   subscribeUser2() {

//     this.user2?.unsubscribe();

//     this.user2 = this.notifications.subscribe(message => {
//       console.log('User 2:', message);
//     });

//   }

//   sendNotification() {

//     this.notifications.next('New order received');

//   }

//   unsubscribeUser1() {

//     this.user1?.unsubscribe();

//   }

//   unsubscribeUser2() {

//     this.user2?.unsubscribe();

//   }

//   ngOnDestroy() {

//     this.user1?.unsubscribe();
//     this.user2?.unsubscribe();
//     this.notifications.complete();

//   }

// }

import { Component } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-subject-demo',
  imports: [],
  templateUrl: './subject-demo.html',
  styleUrl: './subject-demo.css',
})
export class SubjectDemo {
  subscriber1Values: number[] = [];
  subscriber2Values: number[] = [];

  startObservable() {
    this.subscriber1Values = [];
    this.subscriber2Values = [];
    const subject = new BehaviorSubject<number>(0);

    subject.subscribe((value) => {
      this.subscriber1Values.push(value);
      console.log('Subscriber 1:', value);
    });

    subject.next(10);
    subject.next(20);

    subject.subscribe((value) => {
      this.subscriber2Values.push(value);
      console.log('Subscriber 2:', value);
    });

    subject.next(30);
    subject.next(40);

    subject.complete();
  }
}