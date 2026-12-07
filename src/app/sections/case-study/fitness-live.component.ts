import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { Exercise } from '../../content/types';
import { PhoneComponent } from '../work/visuals/phone.component';
import { FitnessScreenComponent } from '../work/visuals/fitness-screen.component';

/** Pick an exercise, flip between correct form and its common mistake, and watch the live screen react. */
@Component({
  selector: 'app-fitness-live',
  imports: [PhoneComponent, FitnessScreenComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="live">
      <div class="controls">
        <div class="tabs" role="tablist" [attr.aria-label]="t().fitness.liveTitle">
          @for (e of exercises; track e) {
            <button type="button" role="tab" [attr.aria-selected]="exercise() === e" [class.on]="exercise() === e" (click)="exercise.set(e)">
              {{ t().fitness.exercises[e].name }}
            </button>
          }
        </div>

        <div class="toggle" role="group">
          <button type="button" [class.on]="!bad()" [attr.aria-pressed]="!bad()" (click)="bad.set(false)"><i class="ok"></i>{{ t().fitness.showCorrect }}</button>
          <button type="button" [class.on]="bad()" [attr.aria-pressed]="bad()" (click)="bad.set(true)"><i class="no"></i>{{ t().fitness.showWrong }}</button>
        </div>

        <div class="info" aria-live="polite">
          <p class="method mono">{{ ex().method }}</p>
          <p class="mistake">{{ ex().mistake }}</p>
          <p class="rule">{{ ex().rule }}</p>
        </div>

        <div class="levels">
          <p class="lv-title">{{ t().fitness.levelsTitle }}</p>
          <div class="lv-row">
            @for (l of t().fitness.levels; track $index) {
              <button type="button" [class.on]="level() === $index" (click)="level.set($index)">
                <b>{{ l.name }}</b>
                <span dir="ltr">{{ l.reps }} × {{ l.sets }}</span>
              </button>
            }
          </div>
          <p class="lv-note">{{ t().fitness.levelsNote }}</p>
        </div>
      </div>

      <div class="device">
        <div class="glow" [class.bad]="bad()" aria-hidden="true"></div>
        <app-phone class="ph" [dark]="true">
          <app-fitness-screen screen="live" [t]="t().fitness" [exercise]="exercise()" [bad]="bad()" [level]="level()" [rtl]="i18n.isRtl()" />
        </app-phone>
        <p class="note">{{ t().caseStudy.illustrative }}</p>
      </div>
    </div>
  `,
  styles: `
    .live { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: clamp(24px, 5vw, 64px); align-items: center; padding: clamp(20px, 3vw, 36px); border-radius: var(--radius-lg); background: linear-gradient(160deg, color-mix(in srgb, #2f6bff 6%, var(--bg-elev)), var(--bg-elev)); box-shadow: inset 0 0 0 1px var(--line); }
    .controls { display: grid; gap: 18px; }
    .tabs { display: flex; flex-wrap: wrap; gap: 6px; }
    .tabs button { padding: 9px 14px; border-radius: 999px; font-size: 14px; font-weight: 550; box-shadow: inset 0 0 0 1px var(--line-strong); transition: background-color .25s, color .25s, box-shadow .25s; }
    .tabs button:hover { background: var(--surface); }
    .tabs button.on { background: #2f6bff; color: #fff; box-shadow: none; }
    .toggle { display: inline-grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 14px; background: var(--surface); justify-self: start; }
    .toggle button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 9px 14px; border-radius: 10px; font-size: 14px; font-weight: 550; color: var(--ink-2); transition: background-color .25s, color .25s; }
    .toggle button.on { background: var(--bg); color: var(--ink); box-shadow: var(--shadow); }
    .toggle i { width: 8px; height: 8px; border-radius: 50%; }
    .toggle .ok { background: #22c58b; } .toggle .no { background: #ff5a5f; }
    .info { display: grid; gap: 6px; padding: 18px 20px; border-radius: 16px; background: var(--bg); box-shadow: inset 0 0 0 1px var(--line); min-height: 140px; }
    .method { font-size: 12px; color: #2f6bff; }
    :host-context([data-theme='dark']) .method { color: #7aa2ff; }
    .mistake { font-size: 19px; font-weight: 600; letter-spacing: -.01em; }
    .rule { color: var(--ink-2); font-size: 15px; }
    .levels { display: grid; gap: 8px; }
    .lv-title { font-size: 13px; font-weight: 600; color: var(--ink-3); }
    .lv-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .lv-row button { display: grid; gap: 2px; padding: 12px; border-radius: 12px; text-align: start; background: var(--bg); box-shadow: inset 0 0 0 1px var(--line); transition: box-shadow .25s; }
    .lv-row button.on { box-shadow: inset 0 0 0 1.5px #2f6bff; }
    .lv-row b { font-size: 14px; font-weight: 600; } .lv-row span { font-size: 13px; color: var(--ink-3); font-family: var(--font-mono); }
    .lv-note { font-size: 13px; color: var(--ink-3); }
    .device { position: relative; display: grid; justify-items: center; gap: 12px; }
    .ph { --pw: clamp(200px, 20vw, 250px); position: relative; z-index: 1; }
    .glow { position: absolute; inset: 10% -20%; background: radial-gradient(closest-side, rgb(34 197 139 / .28), rgb(47 107 255 / .12) 60%, transparent); filter: blur(30px); transition: background .4s; }
    .glow.bad { background: radial-gradient(closest-side, rgb(255 90 95 / .3), rgb(47 107 255 / .1) 60%, transparent); }
    .note { font-size: 12px; color: var(--ink-3); }
    @media (max-width: 760px) { .live { grid-template-columns: 1fr; } .device { order: -1; } }
  `,
})
export class FitnessLiveComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly exercises: Exercise[] = ['pushup', 'squat', 'hammer', 'barbell'];
  protected readonly exercise = signal<Exercise>('squat');
  protected readonly bad = signal(false);
  protected readonly level = signal(0);
  protected readonly ex = computed(() => this.t().fitness.exercises[this.exercise()]);
}
