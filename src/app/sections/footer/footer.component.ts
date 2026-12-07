import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { UiService } from '../../core/ui.service';
import { PROFILE } from '../../content/profile';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-footer',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="container">
        <p class="wordmark" aria-hidden="true">
          <span>{{ t().hero.firstName }}</span> <span class="voice">{{ t().hero.lastName }}</span>
        </p>
        <div class="row">
          <p class="built">{{ t().footer.built }}</p>
          <ul class="links">
            <li><a class="link-underline" [href]="profile.github" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a class="link-underline" [href]="profile.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
        <div class="row small">
          <p class="subtle">© {{ year }} {{ t().hero.firstName }} {{ t().hero.lastName }}. {{ t().footer.rights }}</p>
          <button class="kbd" type="button" (click)="ui.paletteOpen.set(true)"><app-icon name="command" [size]="14" /> {{ t().footer.shortcuts }}</button>
          <a class="top" href="#top" (click)="$event.preventDefault(); ui.scrollTo('top')">{{ t().footer.top }} <app-icon name="arrow-down" [size]="15" /></a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host { display: block; }
    .footer { padding: 40px 0 32px; overflow: clip; }
    .wordmark { font-size: clamp(64px, 15.5vw, 260px); line-height: .8; letter-spacing: -0.06em; font-weight: 600; white-space: nowrap; color: transparent; -webkit-text-stroke: 1px var(--line-strong); user-select: none; margin-bottom: 40px; }
    .wordmark .voice { font-weight: 400; letter-spacing: -0.04em; margin-inline-start: .18em; }
    :host-context([lang='ar']) .wordmark { letter-spacing: 0; line-height: 1.2; font-size: clamp(56px, 13vw, 210px); }
    .row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px 32px; padding: 20px 0; border-top: 1px solid var(--line); }
    .built { color: var(--ink-2); font-size: 15px; }
    .links { display: flex; gap: 24px; font-size: 15px; font-weight: 550; }
    .small { font-size: 13px; }
    .kbd { display: inline-flex; align-items: center; gap: 8px; color: var(--ink-3); font-size: 13px; transition: color .2s; }
    .kbd:hover { color: var(--ink); }
    .top { display: inline-flex; align-items: center; gap: 6px; font-weight: 550; }
    .top app-icon { transform: rotate(180deg); transition: transform .4s var(--ease); }
    .top:hover app-icon { transform: rotate(180deg) translateY(3px); }
  `,
})
export class FooterComponent {
  protected readonly t = inject(I18nService).t;
  protected readonly ui = inject(UiService);
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
}
