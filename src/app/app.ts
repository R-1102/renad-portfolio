import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { I18nService } from './core/i18n.service';
import { ThemeService } from './core/theme.service';
import { UiService } from './core/ui.service';
import { AboutComponent } from './sections/about/about.component';
import { CaseStudyComponent } from './sections/case-study/case-study.component';
import { CommandPaletteComponent } from './sections/palette/command-palette.component';
import { ContactComponent } from './sections/contact/contact.component';
import { EducationComponent } from './sections/education/education.component';
import { CredentialsComponent } from './sections/credentials/credentials.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { FooterComponent } from './sections/footer/footer.component';
import { HeaderComponent } from './sections/header/header.component';
import { HeroComponent } from './sections/hero/hero.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { WorkComponent } from './sections/work/work.component';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    WorkComponent,
    ExperienceComponent,
    SkillsComponent,
    EducationComponent,
    CredentialsComponent,
    ContactComponent,
    FooterComponent,
    CaseStudyComponent,
    CommandPaletteComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-header />
    <main id="main" [attr.inert]="ui.caseStudy() ? '' : null">
      <app-hero />
      <app-about />
      <app-work />
      <app-experience />
      <app-skills />
      <app-education />
      <app-credentials />
      <app-contact />
    </main>
    <app-footer [attr.inert]="ui.caseStudy() ? '' : null" />
    @if (ui.caseStudy()) {
      @defer (on immediate) {
        <app-case-study />
      }
    }
    <app-command-palette />
  `,
})
export class App {
  protected readonly ui = inject(UiService);

  constructor() {
    inject(ThemeService);
    inject(I18nService);
    afterNextRender(() => {
      // A small hello for the engineers who open DevTools.
      console.log(
        '%cRenad Alhazmi%c\nSoftware Engineer · Built with Angular & TypeScript.\nPress ⌘K / Ctrl K anywhere to navigate. github.com/R-1102',
        'font: 600 20px/1.4 system-ui; color: #0b7a64',
        'font: 13px/1.6 system-ui; color: inherit',
      );
    });
  }
}
