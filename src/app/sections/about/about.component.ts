import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { SplitTextComponent } from '../../shared/split-text.component';

@Component({
  selector: 'app-about',
  imports: [RevealDirective, SplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="about" aria-labelledby="about-title">
      <div class="container">
        <header class="head">
          <p class="kicker" reveal>{{ t().about.kicker }}</p>
          <h2 class="display" id="about-title" tabindex="-1" reveal revealKind="fade">
            <app-split [text]="t().about.title" /> <em><app-split [text]="t().about.titleEm" [delay]="180" /></em>
          </h2>
        </header>

        <div class="story">
          <div class="aside">
            <p class="lede big" reveal>{{ t().about.lede }}</p>
            <figure class="signature" reveal [revealDelay]="120" aria-hidden="true">
              <svg viewBox="0 0 240 120" fill="none">
                <path class="sig-path" d="M8 92 C 40 92, 46 30, 78 30 S 112 92, 140 70 S 170 20, 196 40 S 222 88, 232 60" />
                <circle cx="78" cy="30" r="4" class="sig-node" />
                <circle cx="140" cy="70" r="4" class="sig-node" />
                <circle cx="196" cy="40" r="4" class="sig-node" />
                <circle cx="232" cy="60" r="5" class="sig-end" />
              </svg>
              <figcaption class="mono subtle">taibah → elm → ntg → full-stack</figcaption>
            </figure>
          </div>

          <ol class="chapters">
            @for (c of t().about.chapters; track $index) {
              <li class="chapter" reveal [revealDelay]="$index * 60">
                <span class="node" aria-hidden="true"></span>
                <p class="marker">{{ c.marker }}</p>
                <h3>{{ c.title }}</h3>
                <p class="body">{{ c.body }}</p>
              </li>
            }
          </ol>
        </div>

        <div class="principles">
          <h3 class="p-title" reveal>{{ t().about.principlesTitle }}</h3>
          <ul>
            @for (p of t().about.principles; track $index) {
              <li reveal [revealDelay]="$index * 90">
                <span class="p-index mono" aria-hidden="true">{{ $index + 1 }}/{{ t().about.principles.length }}</span>
                <h4>{{ p.title }}</h4>
                <p>{{ p.body }}</p>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly t = inject(I18nService).t;
}
