import { inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class Auth {
    router = inject(Router);

    isLoggedIn = signal<boolean>(false);

    logIn(userName: string, password: string): boolean {
        if(userName === 'admin' && password === 'admin') {
            this.isLoggedIn.set(true);
            return true;
        } else {
            return false;
        }
    }

    logOut(): void {
        this.isLoggedIn.set(false);

        this.router.navigate(['/']);
    }
}
