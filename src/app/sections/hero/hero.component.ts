import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { UiService } from '../../core/ui.service';
import { PROFILE } from '../../content/profile';
import { isFinePointer, prefersReducedMotion } from '../../core/storage';
import { IconComponent } from '../../shared/icon.component';
import { SplitTextComponent } from '../../shared/split-text.component';
import { SpotlightDirective } from '../../shared/spotlight.directive';
import { SystemStackComponent } from './system-stack.component';

@Component({
  selector: 'app-hero',
  imports: [IconComponent, SplitTextComponent, SystemStackComponent, SpotlightDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  protected readonly t = inject(I18nService).t;
  protected readonly ui = inject(UiService);
  protected readonly profile = PROFILE;
  protected readonly ready = signal(false);
  protected readonly settled = signal(false);
  protected readonly time = signal('');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.host.nativeElement.querySelector<HTMLElement>('.hero')!;
      requestAnimationFrame(() => this.ready.set(true));
      setTimeout(() => this.settled.set(true), 1800);

      // Live local time in Saudi Arabia.
      const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: PROFILE.timeZone, hour: '2-digit', minute: '2-digit' });
      const tick = () => this.time.set(fmt.format(new Date()));
      tick();
      const clock = setInterval(tick, 15_000);

      // Pointer-reactive tilt and light, eased with rAF. Desktop only.
      let raf = 0;
      const target = { x: 0, y: 0 };
      const cur = { x: 0, y: 0 };
      const loop = () => {
        cur.x += (target.x - cur.x) * 0.07;
        cur.y += (target.y - cur.y) * 0.07;
        el.style.setProperty('--tilt-x', `${(-cur.y * 7).toFixed(2)}deg`);
        el.style.setProperty('--tilt-z', `${(cur.x * 9).toFixed(2)}deg`);
        el.style.setProperty('--px', `${(50 + cur.x * 30).toFixed(2)}%`);
        el.style.setProperty('--py', `${(45 + cur.y * 30).toFixed(2)}%`);
        raf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.001 ? requestAnimationFrame(loop) : 0;
      };
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (!raf) raf = requestAnimationFrame(loop);
      };
      if (isFinePointer() && !prefersReducedMotion()) el.addEventListener('pointermove', onMove, { passive: true });

      destroyRef.onDestroy(() => {
        clearInterval(clock);
        cancelAnimationFrame(raf);
        el.removeEventListener('pointermove', onMove);
      });
    });
  }
}
