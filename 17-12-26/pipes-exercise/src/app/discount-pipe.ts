import { Pipe, PipeTransform, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Pipe({
  name: 'discount',
})
export class DiscountPipe implements PipeTransform {
  private curreny = inject(CurrencyPipe);

  transform(value: unknown, rate: unknown): string {
    if (typeof value !== 'number' || typeof rate !== 'number') {
      return 'Invalid input';
    }

    const discountedPrice = value - (value * rate) / 100;
    return this.curreny.transform(discountedPrice, 'INR', 'symbol', '1.0-0')!;
  }
}
