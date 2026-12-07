import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, computed, effect, inject, signal, viewChild } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { CASE_SLUGS, UiService } from '../../core/ui.service';
import { PROJECT_META } from '../../content/profile';
import { IconComponent } from '../../shared/icon.component';
import { ProjectVisualComponent } from '../work/visuals/project-visual.component';
import { FitnessLiveComponent } from './fitness-live.component';
import { FitnessScreensComponent } from './fitness-screens.component';
import { SawaArchitectureComponent } from './sawa-architecture.component';
import { SawaJourneyComponent } from './sawa-journey.component';
import { SawaLocaleComponent } from './sawa-locale.component';

@Component({
  selector: 'app-case-study',
  imports: [
    IconComponent,
    ProjectVisualComponent,
    SawaJourneyComponent,
    SawaArchitectureComponent,
    SawaLocaleComponent,
    FitnessLiveComponent,
    FitnessScreensComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './case-study.component.html',
  styleUrl: './case-study.component.scss',
  host: { '(keydown)': 'onKey($event)', '(document:keydown.escape)': 'onDocEscape()' },
})
export class CaseStudyComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly ui = inject(UiService);
  protected readonly t = this.i18n.t;
  private readonly doc = inject(DOCUMENT);
  private readonly dialog = viewChild<ElementRef<HTMLElement>>('dialog');
  private readonly scroller = viewChild<ElementRef<HTMLElement>>('scroller');

  protected readonly caseProjects = computed(() => CASE_SLUGS.map((slug) => this.t().work.projects.find((p) => p.slug === slug)!));
  protected readonly project = computed(() => this.caseProjects().find((p) => p.slug === this.ui.caseStudy())!);
  protected readonly meta = computed(() => PROJECT_META[this.ui.caseStudy()!]);
  protected readonly index = computed(() => this.caseProjects().findIndex((p) => p.slug === this.ui.caseStudy()));
  protected readonly nextProject = computed(() => {
    const list = this.caseProjects();
    return list[(this.index() + 1) % list.length];
  });
  protected readonly activeSection = signal('overview');
  protected readonly sections = computed(() => {
    const c = this.t().caseStudy;
    const s = [
      { id: 'overview', label: c.overview },
      { id: 'contributions', label: c.contributions },
    ];
    if (this.ui.caseStudy() === 'sawa') {
      s.push(
        { id: 'journey', label: this.t().sawa.journeyTitle },
        { id: 'architecture', label: this.t().sawa.archTitle },
        { id: 'locale', label: this.t().sawa.localeTitle },
      );
    }
    if (this.ui.caseStudy() === 'fitness') {
      s.push(
        { id: 'live', label: this.t().fitness.liveTitle },
        { id: 'screens', label: this.t().fitness.screensTitle },
      );
    }
    s.push({ id: 'challenges', label: c.challenges }, { id: 'decisions', label: c.decisions });
    if (this.project()?.outcomes.length) s.push({ id: 'outcomes', label: c.outcomes });
    return s;
  });

  constructor() {
    afterNextRender(() => {
      this.doc.documentElement.style.overflow = 'hidden';
      setTimeout(() => this.dialog()?.nativeElement.querySelector<HTMLElement>('.close')?.focus(), 60);
    });
    // Reset scroll when switching between projects.
    effect(() => {
      this.ui.caseStudy();
      this.scroller()?.nativeElement.scrollTo({ top: 0 });
      this.activeSection.set('overview');
    });
  }

  ngOnDestroy(): void {
    this.doc.documentElement.style.overflow = '';
  }

  protected onScroll(): void {
    const root = this.scroller()?.nativeElement;
    if (!root) return;
    const line = root.getBoundingClientRect().top + 160;
    let current = 'overview';
    for (const s of this.sections()) {
      const el = root.querySelector<HTMLElement>(`[data-cs="${s.id}"]`);
      if (el && el.getBoundingClientRect().top <= line) current = s.id;
    }
    this.activeSection.set(current);
  }

  protected jump(id: string): void {
    const root = this.scroller()?.nativeElement;
    const el = root?.querySelector<HTMLElement>(`[data-cs="${id}"]`);
    if (root && el) root.scrollTo({ top: el.offsetTop - 80, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  protected onDocEscape(): void {
    if (!this.ui.paletteOpen()) this.ui.closeCase();
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      e.stopPropagation();
      this.ui.closeCase();
      return;
    }
    if (e.key !== 'Tab') return;
    // Keep focus inside the dialog.
    const root = this.dialog()?.nativeElement;
    if (!root) return;
    const focusables = Array.from(root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(
      (el) => el.offsetParent !== null,
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && this.doc.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && this.doc.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}
