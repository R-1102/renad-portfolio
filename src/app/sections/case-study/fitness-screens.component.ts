import { ChangeDetectionStrategy, Component, ElementRef, inject, viewChild } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { IconComponent } from '../../shared/icon.component';
import { PhoneComponent } from '../work/visuals/phone.component';
import { FitnessScreenComponent } from '../work/visuals/fitness-screen.component';

/** A horizontal gallery of the redesigned Fitness Tracker screens. */
@Component({
  selector: 'app-fitness-screens',
  imports: [PhoneComponent, FitnessScreenComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <div class="strip" #strip tabindex="0" [attr.aria-label]="t().fitness.screensTitle" (keydown.arrowRight)="step(1)" (keydown.arrowLeft)="step(-1)">
        @for (s of t().fitness.screens; track s.kind) {
          <figure>
            <app-phone class="ph" [dark]="s.kind === 'live' || s.kind === 'welcome'">
              <app-fitness-screen [screen]="s.kind" [t]="t().fitness" exercise="pushup" [rtl]="i18n.isRtl()" />
            </app-phone>
            <figcaption>{{ s.label }}</figcaption>
          </figure>
        }
      </div>
      <div class="nav">
        <button type="button" class="round" (click)="step(-1)" [attr.aria-label]="t().caseStudy.prev"><app-icon name="chevronLeft" /></button>
        <button type="button" class="round" (click)="step(1)" [attr.aria-label]="t().caseStudy.next"><app-icon name="chevronRight" /></button>
      </div>
    </div>
  `,
  styles: `
    .wrap { display: grid; gap: 12px; }
    .strip { display: flex; gap: clamp(14px, 2vw, 24px); overflow-x: auto; scroll-snap-type: x mandatory; padding: clamp(20px, 3vw, 32px); border-radius: var(--radius-lg); background: linear-gradient(160deg, color-mix(in srgb, #2f6bff 7%, var(--bg-elev)), var(--bg-elev)); box-shadow: inset 0 0 0 1px var(--line); scrollbar-width: thin; }
    figure { flex: none; display: grid; justify-items: center; gap: 12px; scroll-snap-align: start; min-width: 0; }
    .ph { --pw: clamp(170px, 16vw, 200px); }
    figcaption { font-size: 13px; font-weight: 600; color: var(--ink-2); }
    .nav { display: flex; gap: 8px; justify-content: flex-end; }
    .round { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--line-strong); }
    .round:hover { background: var(--surface); }
    :host-context([dir='rtl']) .round app-icon { transform: scaleX(-1); }
  `,
})
export class FitnessScreensComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  private readonly strip = viewChild<ElementRef<HTMLElement>>('strip');

  protected step(dir: 1 | -1): void {
    const el = this.strip()?.nativeElement;
    if (!el) return;
    const rtl = this.i18n.isRtl() ? -1 : 1;
    el.scrollBy({ left: dir * rtl * 230, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
}
