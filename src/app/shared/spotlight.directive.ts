import { Directive, ElementRef, inject } from '@angular/core';

/** Writes the pointer position into --mx / --my so CSS can light the element from the cursor. */
@Directive({
  selector: '[spotlight]',
  host: { '(pointermove)': 'move($event)' },
})
export class SpotlightDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  move(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    const r = this.el.nativeElement.getBoundingClientRect();
    this.el.nativeElement.style.setProperty('--mx', `${e.clientX - r.left}px`);
    this.el.nativeElement.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}
