import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { EXPERIENCE_LOGOS } from '../../content/profile';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SplitTextComponent } from '../../shared/split-text.component';

@Component({
  selector: 'app-experience',
  imports: [IconComponent, RevealDirective, SplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="experience" aria-labelledby="experience-title">
      <div class="container layout">
        <header class="head">
          <p class="kicker" reveal>{{ t().experience.kicker }}</p>
          <h2 class="display" id="experience-title" tabindex="-1" reveal revealKind="fade">
            <app-split [text]="t().experience.title" /> <em><app-split [text]="t().experience.titleEm" [delay]="140" /></em>
          </h2>
          <p class="muted" reveal [revealDelay]="100">{{ t().experience.intro }}</p>
        </header>

        <ol class="timeline">
          @for (e of t().experience.items; track e.id; let i = $index) {
            <li class="item" [class.open]="open().has(e.id)" reveal [revealDelay]="i * 80">
              <span class="node" aria-hidden="true"></span>
              <h3>
                <button
                  type="button"
                  class="row"
                  [attr.aria-expanded]="open().has(e.id)"
                  [attr.aria-controls]="'exp-' + e.id"
                  (click)="toggle(e.id)"
                >
                  <span class="period mono" dir="ltr">{{ e.period }}</span>
                  @if (logos[e.id]; as lg) {
                    <span class="logo" [class.has-img]="!!lg.src" [style.--lg]="lg.bg ?? null" aria-hidden="true">
                      @if (lg.src) {
                        <img [src]="lg.src" alt="" loading="lazy" />
                      } @else {
                        <span class="initial">{{ lg.initial }}</span>
                      }
                    </span>
                  }
                  <span class="main">
                    <span class="role">{{ e.role }}</span>
                    <span class="org">{{ e.org }} <span class="type">· {{ e.type }}</span></span>
                    <span class="summary">{{ e.summary }}</span>
                  </span>
                  <span class="toggle" aria-hidden="true"><app-icon name="plus" [size]="16" /></span>
                  <span class="visually-hidden">{{ open().has(e.id) ? t().experience.collapse : t().experience.expand }}</span>
                </button>
              </h3>
              <div class="panel" [id]="'exp-' + e.id" role="region" [attr.aria-label]="e.org">
                <div class="panel-inner">
                  <div class="cols">
                    <div>
                      <p class="label">{{ t().experience.responsibilities }}</p>
                      <ul class="points">
                        @for (pt of e.points; track $index) {
                          <li>{{ pt }}</li>
                        }
                      </ul>
                    </div>
                    <div>
                      <p class="label">{{ t().experience.tech }}</p>
                      <ul class="tech">
                        @for (tc of e.tech; track tc) {
                          <li class="chip">{{ tc }}</li>
                        }
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .layout { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: clamp(40px, 6vw, 96px); align-items: start; }
    .head { position: sticky; top: calc(var(--header-h) + 40px); display: grid; gap: 20px; }
    .head h2 { font-size: clamp(40px, 4.6vw, 64px); outline: none; }
    .timeline { position: relative; display: grid; border-top: 1px solid var(--line-strong); }
    .item { position: relative; border-bottom: 1px solid var(--line-strong); }
    .node { position: absolute; inset-inline-start: -5px; top: 34px; width: 9px; height: 9px; border-radius: 50%; background: var(--bg); box-shadow: inset 0 0 0 1.5px var(--ink-3); transition: background-color .3s, box-shadow .3s; display: none; }
    .item h3 { font: inherit; }
    .row { font-weight: 400; display: grid; grid-template-columns: 130px 56px minmax(0, 1fr) auto; gap: 20px; align-items: start; width: 100%; padding: 28px 0; text-align: start; }
    .period { font-size: 13px; color: var(--ink-3); padding-top: 6px; }
    :host-context([dir='rtl']) .period { text-align: end; }
    .main { display: grid; gap: 4px; }
    .role { font-size: clamp(22px, 2.2vw, 30px); font-weight: 560; letter-spacing: -0.025em; line-height: 1.15; transition: color .2s; }
    :host-context([lang='ar']) .role { letter-spacing: 0; line-height: 1.5; }
    .row:hover .role { color: var(--accent); }
    .org { font-size: 16px; font-weight: 550; }
    .type { font-weight: 400; color: var(--ink-3); }
    .summary { color: var(--ink-2); font-size: 15.5px; margin-top: 4px; }
    .toggle { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--line-strong); transition: transform .5s var(--ease), background-color .3s, color .3s; }
    .open .toggle { transform: rotate(45deg); background: var(--ink); color: var(--bg); }
    .panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .6s var(--ease); }
    .open .panel { grid-template-rows: 1fr; }
    .panel-inner { overflow: hidden; padding-inline-start: 226px; }
    .period:lang(ar) { font-family: var(--font-sans); letter-spacing: 0; }
    .logo { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 14px; background: var(--lg, var(--surface)); color: var(--ink-2); box-shadow: inset 0 0 0 1px var(--line); overflow: hidden; }
    .logo.has-img { background: #fff; padding: 6px; }
    .logo img { width: 100%; height: 100%; object-fit: contain; }
    .initial { font-weight: 600; font-size: 20px; letter-spacing: .02em; font-family: var(--font-sans); }
    .cols { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 32px; padding-bottom: 32px; opacity: 0; transform: translateY(-6px); transition: opacity .4s, transform .6s var(--ease); }
    .open .cols { opacity: 1; transform: none; transition-delay: .1s; }
    .label { font-size: 12.5px; font-weight: 600; color: var(--ink-3); margin-bottom: 12px; }
    .points { display: grid; gap: 10px; }
    .points li { position: relative; padding-inline-start: 18px; color: var(--ink-2); font-size: 15.5px; }
    .points li::before { content: ''; position: absolute; inset-inline-start: 0; top: .7em; width: 8px; height: 1px; background: var(--accent); }
    .tech { display: flex; flex-wrap: wrap; gap: 6px; }
    @media (max-width: 960px) {
      .layout { grid-template-columns: 1fr; }
      .head { position: static; }
    }
    @media (max-width: 640px) {
      .row { grid-template-columns: 48px minmax(0, 1fr) auto; gap: 14px; }
      .period { grid-column: 1 / -1; padding: 0; }
      .logo { width: 48px; height: 48px; border-radius: 12px; }
      .panel-inner { padding-inline-start: 0; }
      .cols { grid-template-columns: 1fr; gap: 24px; }
    }
  `,
})
export class ExperienceComponent {
  protected readonly t = inject(I18nService).t;
  protected readonly open = signal(new Set<string>(['ntg']));
  protected readonly logos = EXPERIENCE_LOGOS;

  protected toggle(id: string): void {
    this.open.update((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }
}
