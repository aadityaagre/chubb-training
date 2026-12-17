import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators, ValidationErrors } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  registrationForm = new FormGroup({
    username: new FormControl('', [Validators.required, this.noSpaces]),
    mobileNumber: new FormControl('', [Validators.required, Validators.pattern('^[1-9][0-9]{9}$')]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', Validators.required)
  },
  {
    validators: this.passwordsMatch
  }
);

 noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) {
      return { spacesNotAllowed: true };
    }

    return null;
  }


  passwordsMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  register() {
    if (this.registrationForm.valid) {
      console.log(this.registrationForm.value);
    }
  }
}
