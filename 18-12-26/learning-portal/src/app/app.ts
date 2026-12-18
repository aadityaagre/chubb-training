import { Component, inject, signal} from '@angular/core';
import { RouterOutlet, RouterLink, Router, NavigationEnd} from '@angular/router';
import { filter } from 'rxjs/internal/operators/filter';
import { Auth } from './auth';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  authService = inject(Auth);

  router = inject(Router)

  currentRoute = signal<string>('');

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
    ).subscribe((event) => {
      this.currentRoute.set(event.urlAfterRedirects);
    });
  }
}
