import { Directive, ElementRef, EventEmitter, inject, Output } from '@angular/core';

@Directive({
  selector: '[appPulse]',
  host: {
    '(click)': 'pulse()',
  },
})
export class Pulse {
  el = inject(ElementRef);

  @Output()
  pulseEnd = new EventEmitter<void>();

  pulse() {
    this.el.nativeElement.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }],
      { duration: 300, easing: 'ease' },
    ).finished.then(() => this.pulseEnd.emit());
  }
}
