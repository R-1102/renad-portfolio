import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { prefersReducedMotion } from '../../core/storage';
import { PhoneComponent } from '../work/visuals/phone.component';
import { SawaScreenComponent } from '../work/visuals/sawa-screen.component';

/** Step-through walkthrough of the Sawa member journey. Auto-advances until the visitor takes over. */
@Component({
  selector: 'app-sawa-journey',
  imports: [PhoneComponent, SawaScreenComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="journey">
      <ol class="steps" role="list">
        @for (s of t().sawa.journey; track $index) {
          <li>
            <button type="button" [class.on]="step() === $index" [attr.aria-pressed]="step() === $index" (click)="pick($index)">
              <span class="num mono">{{ $index + 1 }}</span>
              <span class="txt">
                <b>{{ s.title }}</b>
                <span>{{ s.body }}</span>
              </span>
              @if (step() === $index && auto()) {
                <span class="bar" aria-hidden="true"></span>
              }
            </button>
          </li>
        }
      </ol>
      <div class="device">
        <div class="glow" aria-hidden="true"></div>
        <app-phone class="ph">
          @for (s of t().sawa.journey; track $index) {
            @if (step() === $index) {
              <div class="screen-wrap">
                <app-sawa-screen [screen]="s.screen" [lang]="i18n.lang()" [strings]="t().sawa.strings" />
              </div>
            }
          }
        </app-phone>
        <p class="note">{{ t().caseStudy.illustrative }}</p>
      </div>
    </div>
  `,
  styles: `
    .journey { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: clamp(24px, 5vw, 72px); align-items: center; padding: clamp(20px, 3vw, 40px); border-radius: var(--radius-lg); background: color-mix(in srgb, #ff6f3c 4%, var(--bg-elev)); box-shadow: inset 0 0 0 1px var(--line); }
    .steps { display: grid; gap: 4px; }
    button { position: relative; display: flex; gap: 14px; width: 100%; padding: 14px 16px; border-radius: 14px; text-align: start; overflow: hidden; transition: background-color .3s; }
    button:hover { background: var(--surface); }
    button.on { background: var(--bg); box-shadow: var(--shadow); }
    .num { display: grid; place-items: center; flex: none; width: 26px; height: 26px; border-radius: 8px; font-size: 12px; background: var(--surface); color: var(--ink-3); transition: background-color .3s, color .3s; }
    .on .num { background: #ff6f3c; color: #fff; }
    .txt { display: grid; gap: 2px; }
    .txt b { font-weight: 600; }
    .txt span { font-size: 14.5px; color: var(--ink-2); display: none; }
    .on .txt span { display: block; }
    .bar { position: absolute; inset: auto 0 0; height: 2px; background: #ff6f3c; transform-origin: left; animation: fill 4s linear forwards; }
    :host-context([dir='rtl']) .bar { transform-origin: right; }
    @keyframes fill { from { transform: scaleX(0); } }
    .device { position: relative; display: grid; justify-items: center; gap: 12px; }
    .ph { --pw: clamp(200px, 20vw, 250px); position: relative; z-index: 1; }
    .glow { position: absolute; inset: 10% -20%; background: radial-gradient(closest-side, rgb(255 111 60 / .25), rgb(74 144 226 / .12) 60%, transparent); filter: blur(30px); }
    .screen-wrap { position: absolute; inset: 0; animation: swap .6s var(--ease) both; }
    @keyframes swap { from { opacity: 0; transform: translateY(12px) scale(.98); } }
    .note { font-size: 12px; color: var(--ink-3); }
    @media (max-width: 720px) { .journey { grid-template-columns: 1fr; } .device { order: -1; } }
  `,
})
export class SawaJourneyComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly step = signal(0);
  protected readonly auto = signal(!prefersReducedMotion());

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const id = setInterval(() => {
        if (this.auto()) this.step.update((s) => (s + 1) % this.t().sawa.journey.length);
      }, 4000);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }

  protected pick(i: number): void {
    this.auto.set(false);
    this.step.set(i);
  }
}
