import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemperatureController } from './temperature-controller';

describe('TemperatureController', () => {
  let component: TemperatureController;
  let fixture: ComponentFixture<TemperatureController>;
  let temp: HTMLElement;
  let increaseButton: HTMLElement;
  let decreaseButton: HTMLElement;
  let resetButton: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemperatureController],
    });

    fixture = TestBed.createComponent(TemperatureController);
    component = fixture.componentInstance;
    temp = fixture.nativeElement.querySelector('h3');
    increaseButton = fixture.nativeElement.querySelector('#increase');
    decreaseButton = fixture.nativeElement.querySelector('#decrease');
    resetButton = fixture.nativeElement.querySelector('#reset');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('initial temperature should be 24', () => {
    expect(component.temperature()).toBe(24);
    expect(temp.textContent).toContain('24oC');
  });

  it('should increase temperature', () => {
    component.increaseTemperature();
    expect(component.temperature()).toBe(25);
    fixture.detectChanges();
    expect(temp.textContent).toContain('25oC');
  });

  it('should decrease temperature', () => {
    component.decreaseTemperature();
    expect(component.temperature()).toBe(23);
    fixture.detectChanges();
    expect(temp.textContent).toContain('23oC');
  });

  it('should reset temperature', () => {
    component.increaseTemperature();
    component.increaseTemperature();
    component.resetTemperature();
    fixture.detectChanges();
    expect(component.temperature()).toBe(24);
    expect(temp.textContent).toContain('24oC');
  });

  it('should not increase temperature above maximum', () => {
    for (let i = 0; i < 10; i++) {
      component.increaseTemperature();
    }
    fixture.detectChanges();
    expect(component.temperature()).toBe(30);
    expect(temp.textContent).toContain('30oC');
  });
  
  it('should not decrease temperature below minimum', () => {
    for (let i = 0; i < 10; i++) {
      component.decreaseTemperature();
    }
    fixture.detectChanges();
    expect(component.temperature()).toBe(16);
    expect(temp.textContent).toContain('16oC');
  });

  it('should increase temperature when increase button is clicked', () => {
    increaseButton.click();
    fixture.detectChanges();
    expect(component.temperature()).toBe(25);
    expect(temp.textContent).toContain('25oC');
  });

  it('should decrease temperature when decrease button is clicked', () => {
    decreaseButton.click();
    fixture.detectChanges();
    expect(component.temperature()).toBe(23);
    expect(temp.textContent).toContain('23oC');
  });

  it('should reset temperature when reset button is clicked', () => {
    increaseButton.click();
    resetButton.click();
    fixture.detectChanges();
    expect(component.temperature()).toBe(24);
    expect(temp.textContent).toContain('24oC');
  });
});
