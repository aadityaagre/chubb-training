import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-addresses',
  imports: [ReactiveFormsModule],
  templateUrl: './addresses.html',
  styleUrl: './addresses.css'
})
export class Addresses {

  addressForm = new FormGroup({

    name: new FormControl('', Validators.required),

    mobile_number: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{10}$')]),

    addresses: new FormArray([
      new FormControl('', Validators.required)
    ])

  });

  get addresses() {
    return this.addressForm.controls.addresses;
  }

  addAddress() {
    if (this.addresses.length < 5) {
      this.addresses.push(
        new FormControl('', Validators.required)
      );
    } else {
      alert('Maximum of 5 addresses allowed!');
    }
  }

  removeAddress(index: number) {
    this.addresses.removeAt(index);
  }

  submitForm() {
    if (this.addressForm.valid) {
      console.log(this.addressForm.value);
    }
  }
}