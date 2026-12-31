import { Service, signal, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/internal/operators/filter';

@Service()
export class Route {
    router = inject(Router);
    
    currentRoute = signal('');

    constructor() {
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd),
            takeUntilDestroyed()
        ).subscribe((event: NavigationEnd) => {
            this.currentRoute.set(event.urlAfterRedirects);
        });
    }
}
