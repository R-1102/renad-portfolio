import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { UiService } from '../../core/ui.service';
import { PROJECT_META } from '../../content/profile';
import { APP_SLUGS, ProjectSlug } from '../../content/types';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SplitTextComponent } from '../../shared/split-text.component';
import { SpotlightDirective } from '../../shared/spotlight.directive';
import { ProjectVisualComponent } from './visuals/project-visual.component';

@Component({
  selector: 'app-work',
  imports: [IconComponent, RevealDirective, SplitTextComponent, SpotlightDirective, ProjectVisualComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './work.component.html',
  styleUrl: './work.component.scss',
})
export class WorkComponent {
  protected readonly t = inject(I18nService).t;
  protected readonly ui = inject(UiService);
  protected readonly meta = PROJECT_META;
  /** Apps I worked on but don't own: shown as interface + description, without a case study. */
  protected isApp(slug: ProjectSlug): boolean {
    return APP_SLUGS.includes(slug);
  }
}
