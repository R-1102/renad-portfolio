import { ChangeDetectionStrategy, Component, DOCUMENT, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { CREDENTIALS } from '../../content/profile';
import { RevealDirective } from '../../shared/reveal.directive';
import { SplitTextComponent } from '../../shared/split-text.component';

/** Honors & awards, then licenses & certifications (newest first). */
@Component({
  selector: 'app-credentials',
  imports: [RevealDirective, SplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="credentials" aria-labelledby="credentials-title">
      <div class="container">
        <header class="section-head">
          <p class="kicker" reveal>{{ t().credentials.kicker }}</p>
          <h2 class="display" id="credentials-title" tabindex="-1" reveal revealKind="fade">
            <app-split [text]="t().credentials.title" /> <em><app-split [text]="t().credentials.titleEm" [delay]="140" /></em>
          </h2>
          <p class="lede" reveal>{{ t().credentials.intro }}</p>
        </header>

        <h3 class="group" reveal>{{ t().credentials.honorsTitle }} <span class="count mono">{{ honors().length }}</span></h3>
        <ul class="honors">
          @for (c of honors(); track c.id; let i = $index) {
            <li class="card honor" reveal [revealDelay]="i * 100">
              @if (c.cert) {
                <button class="paper" type="button" (click)="view(c, $event)" [attr.aria-label]="t().credentials.view + ': ' + c.text.title">
                  <img [src]="c.thumb" [alt]="t().credentials.certAlt + ': ' + c.text.title" loading="lazy" />
                  <span class="zoom" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                </button>
              }
              <div class="body">
                <div class="issuer">
                  <span class="logo" [class.fill]="c.fill"><img [src]="c.logo" alt="" loading="lazy" /></span>
                  <span class="who">
                    <b>{{ c.text.issuer }}</b>
                    <span class="date">{{ c.dateLabel }}</span>
                  </span>
                </div>
                <h4>{{ c.text.title }}</h4>
                @if (c.text.body) {
                  <p class="desc">{{ c.text.body }}</p>
                }
                @if (c.text.associated) {
                  <p class="meta">{{ t().credentials.associated }} <b>{{ c.text.associated }}</b></p>
                }
              </div>
            </li>
          }
        </ul>

        <h3 class="group" reveal>{{ t().credentials.licensesTitle }} <span class="count mono">{{ licenses().length }}</span></h3>
        <ul class="licenses">
          @for (c of licenses(); track c.id; let i = $index) {
            <li class="card license" reveal [revealDelay]="(i % 3) * 90">
              @if (c.cert) {
                <button class="paper" type="button" (click)="view(c, $event)" [attr.aria-label]="t().credentials.view + ': ' + c.text.title">
                  <img [src]="c.thumb" [alt]="t().credentials.certAlt + ': ' + c.text.title" loading="lazy" />
                  <span class="zoom" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                </button>
              }
              <div class="issuer">
                <span class="logo" [class.fill]="c.fill"><img [src]="c.logo" alt="" loading="lazy" /></span>
                <span class="who">
                  <b>{{ c.text.issuer }}</b>
                  <span class="date">{{ t().credentials.issued }} {{ c.dateLabel }}@if (c.expiresLabel) { · {{ t().credentials.expires }} {{ c.expiresLabel }}}</span>
                </span>
              </div>
              <h4>{{ c.text.title }}</h4>
              @if (c.credentialId) {
                <p class="meta">{{ t().credentials.credentialId }} <span class="mono" dir="ltr">{{ c.credentialId }}</span></p>
              }
              @if (c.url) {
                <a class="verify link-underline" [href]="c.url" target="_blank" rel="noopener noreferrer">{{ t().credentials.showCredential }} <span aria-hidden="true">↗</span></a>
              }
              @if (c.text.skills?.length) {
                <ul class="chips">
                  @for (s of c.text.skills; track s) {
                    <li class="chip">{{ s }}</li>
                  }
                </ul>
              }
            </li>
          }
        </ul>
      </div>
    </section>

    @if (viewing(); as v) {
      <div class="lightbox" role="dialog" aria-modal="true" [attr.aria-label]="v.alt" (click)="close()" (keydown.escape)="close()">
        <img [src]="v.src" [alt]="v.alt" (click)="$event.stopPropagation()" />
        <button #closeBtn class="lb-close" type="button" (click)="close()" [attr.aria-label]="t().caseStudy.close">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </button>
      </div>
    }
  `,
  styles: `
    :host { display: block; }
    .section-head h2 { outline: none; }
    .section-head .lede { margin-top: 18px; max-width: 52ch; }
    .group { display: flex; align-items: baseline; gap: 10px; margin: clamp(36px, 5vw, 56px) 0 18px; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-2); }
    :host-context([lang='ar']) .group { letter-spacing: 0; font-size: 15px; }
    .count { font-size: 12px; color: var(--ink-3); letter-spacing: 0; }

    .card { position: relative; display: grid; gap: 14px; align-content: start; padding: clamp(18px, 2.2vw, 26px); border-radius: var(--radius-lg); background: var(--bg-elev); box-shadow: inset 0 0 0 1px var(--line); transition: box-shadow .4s, transform .6s var(--ease); }
    .card:hover { transform: translateY(-3px); box-shadow: inset 0 0 0 1px var(--line-strong), var(--shadow); }

    .paper { position: relative; display: block; width: 100%; padding: 0; aspect-ratio: 1.414 / 1; border-radius: 12px; overflow: hidden; background: #fff; cursor: zoom-in; box-shadow: inset 0 0 0 1px var(--line), 0 10px 24px -14px rgb(0 0 0 / .35); }
    .paper img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .8s var(--ease); }
    .card:hover .paper img { transform: scale(1.03); }
    .paper:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .zoom { position: absolute; inset-block-end: 10px; inset-inline-end: 10px; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; background: rgb(15 17 18 / .72); color: #fff; opacity: 0; transform: translateY(4px); transition: opacity .3s, transform .4s var(--ease); }
    .paper:hover .zoom, .paper:focus-visible .zoom { opacity: 1; transform: none; }
    @media (hover: none) { .zoom { opacity: 1; transform: none; } }
    .verify { justify-self: start; font-size: 13.5px; font-weight: 600; color: var(--accent); }

    .lightbox { position: fixed; inset: 0; z-index: 200; display: grid; place-items: center; padding: clamp(16px, 4vw, 56px); background: rgb(8 9 10 / .86); backdrop-filter: blur(6px); cursor: zoom-out; animation: lb-in .25s ease both; }
    .lightbox img { max-width: min(1200px, 92vw); max-height: 86dvh; width: auto; height: auto; object-fit: contain; border-radius: 10px; background: #fff; box-shadow: 0 30px 80px -20px rgb(0 0 0 / .6); cursor: default; animation: lb-pop .35s var(--ease) both; }
    .lb-close { position: fixed; top: 16px; inset-inline-end: 16px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: rgb(255 255 255 / .12); color: #fff; }
    .lb-close:hover { background: rgb(255 255 255 / .22); }
    .lb-close:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
    @keyframes lb-in { from { opacity: 0; } }
    @keyframes lb-pop { from { opacity: 0; transform: scale(.96); } }

    .issuer { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .logo { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 11px; background: #fff; padding: 5px; box-shadow: inset 0 0 0 1px var(--line); overflow: hidden; }
    .logo.fill { padding: 0; }
    .logo img { width: 100%; height: 100%; object-fit: contain; }
    .logo.fill img { object-fit: cover; }
    .who { display: grid; gap: 2px; min-width: 0; }
    .who b { font-size: 14.5px; font-weight: 600; }
    .date { font-size: 13px; color: var(--ink-3); }
    h4 { font-size: 17px; font-weight: 600; line-height: 1.35; letter-spacing: -0.01em; text-wrap: pretty; }
    :host-context([lang='ar']) h4 { letter-spacing: 0; line-height: 1.6; }
    .desc { color: var(--ink-2); font-size: 15px; line-height: 1.65; }
    .meta { font-size: 13.5px; color: var(--ink-3); }
    .meta b { color: var(--ink-2); font-weight: 600; }
    .meta .mono { color: var(--ink-2); font-size: 12.5px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }

    .honors { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .honor { grid-template-columns: minmax(0, 0.9fr) minmax(0, 1fr); gap: clamp(18px, 2.4vw, 28px); align-items: start; }
    .honor .body { display: grid; gap: 12px; }
    .honor h4 { font-size: 19px; }

    .licenses { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }

    @media (max-width: 1100px) {
      .honor { grid-template-columns: 1fr; }
      .licenses { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 720px) {
      .honors, .licenses { grid-template-columns: 1fr; }
    }
    @media (prefers-reduced-motion: reduce) {
      .card, .paper img { transition: none; }
      .lightbox, .lightbox img { animation: none; }
      .card:hover { transform: none; }
      .card:hover .paper img { transform: none; }
    }
  `,
})
export class CredentialsComponent {
  private readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;

  private readonly items = computed(() => {
    const locale = this.i18n.lang() === 'ar' ? 'ar-u-ca-gregory-nu-latn' : 'en-US';
    const fmt = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' });
    const label = (ym?: string) => (ym ? fmt.format(new Date(`${ym}-01T00:00:00Z`)) : '');
    const text = this.t().credentials.items;
    return [...CREDENTIALS]
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((c) => ({
        ...c,
        text: text[c.id],
        thumb: c.cert?.replace('certs/', 'certs/thumb/'),
        dateLabel: label(c.date),
        expiresLabel: label(c.expires),
      }));
  });

  protected readonly honors = computed(() => this.items().filter((c) => c.kind === 'honor'));
  protected readonly licenses = computed(() => this.items().filter((c) => c.kind === 'license'));

  /** Full-size certificate viewer. */
  protected readonly viewing = signal<{ src: string; alt: string } | null>(null);
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private readonly doc = inject(DOCUMENT);
  private opener: HTMLElement | null = null;

  constructor() {
    effect(() => this.closeBtn()?.nativeElement.focus());
  }

  protected view(c: { cert?: string; text: { title: string } }, e: Event): void {
    if (!c.cert) return;
    this.opener = e.currentTarget as HTMLElement;
    this.doc.documentElement.style.overflow = 'hidden';
    this.viewing.set({ src: c.cert, alt: `${this.t().credentials.certAlt}: ${c.text.title}` });
  }

  protected close(): void {
    this.viewing.set(null);
    this.doc.documentElement.style.overflow = '';
    this.opener?.focus();
  }
}
