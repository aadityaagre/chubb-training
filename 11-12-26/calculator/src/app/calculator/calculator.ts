import { Component, inject } from '@angular/core';
import { CalcService } from '../calc-service';

@Component({
  imports: [],
  selector: 'app-calculator',
  styleUrl: './calculator.css',
  templateUrl: './calculator.html',
})
export class Calculator {
  calc = inject(CalcService);

  a: number = 0;
  b: number = 0;
  result: number | 'Invalid Inputs' = 0;

  updateValue() {
    const aInput = document.getElementById('a') as HTMLInputElement;
    const bInput = document.getElementById('b') as HTMLInputElement;
    this.a = Number(aInput.value);
    this.b = Number(bInput.value);
  }

  add() {
    this.updateValue();
    this.result = this.calc.add(this.a, this.b);
  }

  subtract() {
    this.updateValue();
    this.result = this.calc.subtract(this.a, this.b);
  }

  multiply() {
    this.updateValue();
    this.result = this.calc.multiply(this.a, this.b);
  }

  divide() {
    this.updateValue();

    try {
      this.result = this.calc.divide(this.a, this.b);
    } catch (e) {
      this.result = 'Invalid Inputs';
    }
  }
}
