import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SplitTextComponent } from '../../shared/split-text.component';

@Component({
  selector: 'app-education',
  imports: [RevealDirective, SplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="education" aria-labelledby="education-title">
      <div class="container">
        <header class="section-head">
          <p class="kicker" reveal>{{ t().education.kicker }}</p>
          <h2 class="display" id="education-title" tabindex="-1" reveal revealKind="fade">
            <app-split [text]="t().education.title" /> <em><app-split [text]="t().education.titleEm" [delay]="140" /></em>
          </h2>
        </header>

        <div class="grid">
          <article class="card degree" reveal>
            <div class="gpa" role="img" [attr.aria-label]="t().education.gpaLabel + ' 4.72 / 5'">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" class="track" />
                <circle cx="60" cy="60" r="52" class="arc" pathLength="100" />
              </svg>
              <span class="gpa-num" dir="ltr"><b>4.72</b><span>/5</span></span>
            </div>
            <div class="d-text">
              <p class="label">{{ t().education.gpaLabel }} · {{ t().education.honors }}</p>
              <h3>{{ t().education.degree }}</h3>
              <p class="school">{{ t().education.school }} <span class="subtle mono" dir="ltr">{{ t().education.period }}</span></p>
              <p class="grad">{{ t().education.gradProject }}</p>
            </div>
          </article>

          <article class="card cert" reveal [revealDelay]="120">
            <div class="cert-top">
              <span class="ms" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
              <span class="status"><span class="pulse"></span>{{ t().education.certStatus }}</span>
            </div>
            <p class="label">{{ t().education.certIssuer }}</p>
            <h3>{{ t().education.certTitle }}</h3>
            <p class="muted">{{ t().education.certBody }}</p>
            <div class="indeterminate" aria-hidden="true"><i></i></div>
            <p class="label explore">{{ t().education.exploringTitle }}</p>
            <ul class="chips">
              @for (x of t().education.exploring; track x) {
                <li class="chip">{{ x }}</li>
              }
            </ul>
          </article>
        </div>

        <p class="note voice" reveal>{{ t().education.note }}</p>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .section-head h2 { outline: none; }
    .grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 16px; }
    .card { display: grid; gap: 14px; align-content: start; padding: clamp(24px, 3.4vw, 44px); border-radius: var(--radius-lg); background: var(--bg-elev); box-shadow: inset 0 0 0 1px var(--line); }
    .degree { align-content: center; grid-template-columns: auto minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); align-items: center; }
    .gpa { position: relative; width: clamp(150px, 15vw, 200px); aspect-ratio: 1; display: grid; place-items: center; }
    .gpa svg { position: absolute; inset: 0; transform: rotate(-90deg); }
    .track { fill: none; stroke: var(--surface-2); stroke-width: 4; }
    .arc { fill: none; stroke: var(--accent); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 94.4 100; }
    :host-context(.motion) .arc { stroke-dashoffset: 94.4; transition: stroke-dashoffset 2s var(--ease) .3s; }
    :host-context(.motion) .is-in .arc { stroke-dashoffset: 0; }
    .gpa-num { display: flex; align-items: baseline; gap: 2px; }
    .gpa-num b { font-size: clamp(38px, 4vw, 54px); font-weight: 560; letter-spacing: -0.04em; }
    .gpa-num span { color: var(--ink-3); font-size: 18px; }
    .d-text { display: grid; gap: 10px; }
    .label { font-size: 13px; font-weight: 600; color: var(--accent); }
    h3 { font-size: clamp(24px, 2.4vw, 32px); font-weight: 560; letter-spacing: -0.025em; line-height: 1.15; }
    :host-context([lang='ar']) h3 { letter-spacing: 0; line-height: 1.5; }
    .school { font-size: 17px; font-weight: 550; display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; }
    .school .mono { font-size: 13px; font-weight: 400; }
    .grad { color: var(--ink-2); font-size: 15px; padding-top: 10px; border-top: 1px solid var(--line); }
    .cert-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .ms { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; width: 22px; }
    .ms i { aspect-ratio: 1; background: var(--ink-3); opacity: .55; }
    .ms i:first-child { background: var(--accent); opacity: 1; }
    .status { display: inline-flex; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 99px; background: var(--accent-soft); color: var(--accent); font-size: 12.5px; font-weight: 600; }
    .pulse { width: 7px; height: 7px; border-radius: 50%; background: currentColor; animation: pulse 1.6s ease-in-out infinite; }
    @keyframes pulse { 50% { opacity: .3; } }
    .indeterminate { position: relative; height: 3px; border-radius: 3px; background: var(--surface-2); overflow: hidden; margin: 6px 0; }
    .indeterminate i { position: absolute; inset-block: 0; width: 30%; border-radius: 3px; background: var(--accent); animation: slide 2.4s var(--ease-in-out) infinite; }
    @keyframes slide { from { inset-inline-start: -30%; } to { inset-inline-start: 100%; } }
    .explore { color: var(--ink-3); margin-top: 6px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .note { margin-top: 32px; font-size: clamp(20px, 2vw, 26px); color: var(--ink-2); text-align: center; text-wrap: balance; }
    @media (max-width: 960px) { .grid { grid-template-columns: 1fr; } }
    @media (max-width: 560px) { .degree { grid-template-columns: 1fr; justify-items: start; } }
  `,
})
export class EducationComponent {
  protected readonly t = inject(I18nService).t;
}
