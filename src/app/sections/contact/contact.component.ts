import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { UiService } from '../../core/ui.service';
import { PROFILE } from '../../content/profile';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { SplitTextComponent } from '../../shared/split-text.component';

@Component({
  selector: 'app-contact',
  imports: [IconComponent, RevealDirective, SplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  protected readonly t = inject(I18nService).t;
  protected readonly ui = inject(UiService);
  protected readonly profile = PROFILE;
}
