import { Component, signal, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../auth';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  authService = inject(Auth);
  route = inject(ActivatedRoute);
  router = inject(Router);

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  message = signal<string>('');

  onSubmit() {
    if (this.loginForm.valid) {
      const success = this.authService.logIn(this.loginForm.value.username!, this.loginForm.value.password!);

      if(success) {
        const param = this.route.snapshot.queryParamMap.get('redirectTo');

        if (param) {
          this.router.navigate([param]);
        } else {
          this.router.navigate(['/']);
        }
      } else {
        this.message.set('Login failed. Please check your username and password.');
      }
    }
  }
}
