import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../../../core/i18n.service';
import { PROJECT_META } from '../../../content/profile';
import { ProjectSlug } from '../../../content/types';
import { FitnessScreenComponent } from './fitness-screen.component';
import { NtsScreenComponent } from './nts-screen.component';
import { NusukScreenComponent } from './nusuk-screen.component';
import { PhoneComponent } from './phone.component';
import { SawaScreenComponent } from './sawa-screen.component';

/**
 * One bespoke visual per project. None of them pretend to be product
 * screenshots: Nusuk, NTS and Fitness Tracker are illustrative redesigned
 * interfaces in each product's own colors, and Sawa uses schematic
 * wireframes (or real screenshots once added in profile.ts).
 */
@Component({
  selector: 'app-project-visual',
  imports: [PhoneComponent, SawaScreenComponent, FitnessScreenComponent, NusukScreenComponent, NtsScreenComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-visual.component.html',
  styleUrl: './project-visual.component.scss',
  host: { '[attr.data-slug]': 'slug()' },
})
export class ProjectVisualComponent {
  readonly slug = input.required<ProjectSlug>();
  protected readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly note = computed(() => this.t().work.projects.find((p) => p.slug === this.slug())?.visualNote ?? '');
  protected readonly shots = computed(() => PROJECT_META[this.slug()].screenshots);
  protected readonly logo = computed(() => PROJECT_META[this.slug()].logo ?? null);
  protected readonly name = computed(() => this.t().work.projects.find((p) => p.slug === this.slug())?.name ?? '');
}
