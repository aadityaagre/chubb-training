import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../auth';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  auth = inject(Auth);
  router = inject(Router);

  message = signal('');

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  onSubmit() {
    if(this.loginForm.valid) {
      if(this.auth.login(this.loginForm.value.username!, this.loginForm.value.password!)) {
        this.router.navigate(['/']);
      } else {
        this.message.set('Wrong username or password.');
      }
    }
  }
}
