import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

let observer: IntersectionObserver | null = null;
const getObserver = () =>
  (observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          observer?.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  ));

/**
 * Reveals an element once it scrolls into view.
 * Usage: <div reveal [revealDelay]="120" revealKind="fade">.
 * Content stays visible without JS or with reduced motion (see styles.scss).
 */
@Directive({
  selector: '[reveal]',
  host: { '[attr.data-reveal]': 'revealKind()', '[style.--d.ms]': 'revealDelay()' },
})
export class RevealDirective implements OnDestroy {
  readonly revealDelay = input(0);
  readonly revealKind = input<'up' | 'fade' | 'scale' | ''>('');
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => getObserver().observe(this.el.nativeElement));
  }

  ngOnDestroy(): void {
    observer?.unobserve(this.el.nativeElement);
  }
}
