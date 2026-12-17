import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  experienceForm = new FormGroup({
    name: new FormControl('', Validators.required),
    
    email: new FormControl('', [Validators.required, Validators.email]),
    
    experiences: new FormArray([new FormGroup({
      company: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      duration: new FormControl('', Validators.required),
      salary: new FormControl('', Validators.required)
    })])
  });

  addExperience() {
    this.experienceForm.controls.experiences.push(new FormGroup({
      company: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      duration: new FormControl('', Validators.required),
      salary: new FormControl('', Validators.required)
    }));
  }

  removeExperience(index: number) {
    this.experienceForm.controls.experiences.removeAt(index);
  }

  getTotalCompanies() {
    let tempSet = new Set<string>();

    for(let experience of this.experienceForm.controls.experiences.controls) {
      tempSet.add((experience.value.company ?? '').toLowerCase());
    }

    if(tempSet.has('')) {
      return tempSet.size - 1;
    }

    return tempSet.size;
  }

  getTotalExperience() {
    let total = 0;

    for(let experience of this.experienceForm.controls.experiences.controls) {
      total += Number(experience.value.duration ?? 0);
    }

    return total;
  }

  onSubmit() {
    if(this.experienceForm.valid) {
      console.log(this.experienceForm.value);
    }
  }
}
