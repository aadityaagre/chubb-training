import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-contact-us',
  styleUrl: './contact-us.css',
  templateUrl: './contact-us.html',
})
export class ContactUs {

  contactForm = {
    name: '',
    email: '',
    message: ''
  };

  submitForm(form: NgForm) {
    if(form.valid) {
      console.log(this.contactForm);
      form.resetForm();
    }
  }

}
