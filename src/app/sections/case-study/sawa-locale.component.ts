import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { PhoneComponent } from '../work/visuals/phone.component';
import { SawaScreenComponent } from '../work/visuals/sawa-screen.component';

/** The same Sawa screen in English & Arabic, light & dark: proof of RTL + theming. */
@Component({
  selector: 'app-sawa-locale',
  imports: [PhoneComponent, SawaScreenComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid">
      @for (v of variants; track $index) {
        <figure [style.--i]="$index">
          <app-phone class="ph" [dark]="v.dark">
            <app-sawa-screen screen="communities" [lang]="v.lang" [dark]="v.dark" [strings]="t().sawa.strings" />
          </app-phone>
          <figcaption>
            <span [attr.lang]="v.lang">{{ v.lang === 'ar' ? 'العربية' : 'English' }}</span>
            <span class="subtle">· {{ v.dark ? t().sawa.dark : t().sawa.light }} · {{ v.lang === 'ar' ? 'RTL' : 'LTR' }}</span>
          </figcaption>
        </figure>
      }
    </div>
    <p class="src mono">{{ t().sawa.localeNote }}</p>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 2vw, 24px); padding: clamp(20px, 3vw, 36px); border-radius: var(--radius-lg); background: linear-gradient(135deg, rgb(255 111 60 / .07), rgb(74 144 226 / .07) 55%, rgb(126 214 164 / .08)); box-shadow: inset 0 0 0 1px var(--line); }
    figure { display: grid; justify-items: center; gap: 12px; }
    .ph { --pw: clamp(120px, 15vw, 190px); }
    figcaption { font-size: 13px; font-weight: 600; text-align: center; } figcaption .subtle { margin-inline-start: 4px; font-weight: 500; }
    .src { margin-top: 12px; font-size: 12px; color: var(--ink-3); }
    @media (max-width: 900px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .ph { --pw: min(36vw, 190px); } }
  `,
})
export class SawaLocaleComponent {
  protected readonly t = inject(I18nService).t;
  protected readonly variants = [
    { lang: 'en' as const, dark: false },
    { lang: 'ar' as const, dark: false },
    { lang: 'en' as const, dark: true },
    { lang: 'ar' as const, dark: true },
  ];
}
