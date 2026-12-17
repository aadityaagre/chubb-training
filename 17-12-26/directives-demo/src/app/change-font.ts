import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appChangeFont]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.fontSize.px]': 'isHovered() ? appChangeFont() : 20'
  }
})
export class ChangeFont {
  appChangeFont = input('20');

  isHovered = signal(false);
}