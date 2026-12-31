import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-temperature-controller',
  styleUrl: './temperature-controller.css',
  templateUrl: './temperature-controller.html',
})
export class TemperatureController {
  temperature = signal<number>(24);

  increaseTemperature() {
    if(this.temperature() < 30) {
      this.temperature.update(value => value + 1);
    }
  }

  decreaseTemperature() {
    if(this.temperature() > 16) {
      this.temperature.update(value => value - 1);
    }
  }

  resetTemperature() {
    this.temperature.set(24);
  }
}
