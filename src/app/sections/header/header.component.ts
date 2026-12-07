import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { ThemeService } from '../../core/theme.service';
import { UiService } from '../../core/ui.service';
import { SectionId } from '../../content/types';
import { IconComponent } from '../../shared/icon.component';

const SECTIONS: Exclude<SectionId, 'top'>[] = ['about', 'work', 'experience', 'skills', 'education', 'credentials', 'contact'];

@Component({
  selector: 'app-header',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  host: { '[class.scrolled]': 'scrolled()', '[class.menu-open]': 'menuOpen()' },
})
export class HeaderComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly theme = inject(ThemeService);
  protected readonly ui = inject(UiService);
  protected readonly t = this.i18n.t;
  protected readonly sections = SECTIONS;
  protected readonly active = signal<SectionId>('top');
  protected readonly scrolled = signal(false);
  protected readonly progress = signal(0);
  protected readonly menuOpen = signal(false);
  protected readonly isMac = /Mac|iPhone|iPad/.test(globalThis.navigator?.platform ?? '');
  protected readonly links = computed(() => SECTIONS.map((id) => ({ id, label: this.t().nav[id] })));

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const max = document.documentElement.scrollHeight - innerHeight;
          this.scrolled.set(scrollY > 24);
          this.progress.set(max > 0 ? Math.min(1, scrollY / max) : 0);
          ticking = false;
        });
      };
      addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) this.active.set(e.target.id as SectionId);
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const id of ['top', ...SECTIONS]) {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      }
      destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        io.disconnect();
      });
    });
  }

  protected go(e: Event, id: SectionId): void {
    e.preventDefault();
    this.menuOpen.set(false);
    document.body.style.overflow = '';
    this.ui.scrollTo(id);
  }

  protected toggleMenu(): void {
    const open = !this.menuOpen();
    this.menuOpen.set(open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  protected toggleTheme(e: MouseEvent): void {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.theme.toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  }
}
