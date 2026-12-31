import { Service, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class Auth {
    router = inject(Router);

    private _isLoggedIn = signal(false);
    private _username = signal('');
    private _role = signal('');

    isLoggedIn = this._isLoggedIn.asReadonly();
    username = this._username.asReadonly();
    role = this._role.asReadonly();

    login(username: string, password: string): boolean {
        if(username === 'admin' && password === 'admin') {
            this._isLoggedIn.set(true);
            this._username.set(username);
            this._role.set('Admin');
            return true;
        } else if(username === 'user' && password === 'user123') {
            this._isLoggedIn.set(true);
            this._username.set(username);
            this._role.set('User');
            return true;
        }

        return false;
    }

    logout() {
        this._isLoggedIn.set(false);
        this._username.set('');
        this._role.set('');

        this.router.navigate(['/']);
    }
}