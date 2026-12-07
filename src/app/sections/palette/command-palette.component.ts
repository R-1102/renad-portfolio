import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { ThemeService } from '../../core/theme.service';
import { CASE_SLUGS, UiService } from '../../core/ui.service';
import { PROFILE, PROJECT_META } from '../../content/profile';
import { SectionId } from '../../content/types';
import { IconComponent, IconName } from '../../shared/icon.component';

interface Command {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: IconName;
  keywords: string;
  run: () => void;
}

/** ⌘K / Ctrl K command palette: keyboard-first navigation for the whole site. */
@Component({
  selector: 'app-command-palette',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './command-palette.component.html',
  styleUrl: './command-palette.component.scss',
  host: { '(document:keydown)': 'onGlobalKey($event)' },
})
export class CommandPaletteComponent {
  protected readonly ui = inject(UiService);
  private readonly i18n = inject(I18nService);
  private readonly theme = inject(ThemeService);
  protected readonly t = this.i18n.t;
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');

  protected readonly query = signal('');
  protected readonly cursor = signal(0);
  protected readonly isMac = /Mac|iPhone|iPad/.test(globalThis.navigator?.platform ?? '');
  private lastFocus: HTMLElement | null = null;

  private readonly commands = computed<Command[]>(() => {
    const t = this.t();
    const g = t.palette.groups;
    const a = t.palette.actions;
    const nav: SectionId[] = ['top', 'about', 'work', 'experience', 'skills', 'education', 'credentials', 'contact'];
    const label = (id: SectionId) => (id === 'top' ? t.nav.home : t.nav[id]);
    return [
      ...nav.map<Command>((id) => ({
        id: `nav-${id}`,
        group: g.navigate,
        label: label(id),
        icon: 'arrow',
        keywords: `${id} go section`,
        run: () => this.ui.scrollTo(id),
      })),
      ...t.work.projects
        .filter((p) => (CASE_SLUGS as string[]).includes(p.slug))
        .map<Command>((p) => ({
        id: `case-${p.slug}`,
        group: g.projects,
        label: p.name,
        hint: p.tagline,
        icon: 'layers',
        keywords: `${p.slug} case study project ${PROJECT_META[p.slug].stack.join(' ')}`,
        run: () => this.ui.openCase(p.slug as (typeof CASE_SLUGS)[number]),
      })),
      { id: 'theme', group: g.actions, label: a.theme, icon: this.theme.theme() === 'dark' ? 'sun' : 'moon', keywords: 'dark light mode theme', run: () => this.theme.toggle() },
      { id: 'lang', group: g.actions, label: a.lang, icon: 'globe', keywords: 'arabic english language rtl عربي', run: () => this.i18n.toggle() },
      { id: 'copy', group: g.actions, label: a.copyEmail, hint: PROFILE.email, icon: 'copy', keywords: 'email mail contact copy', run: () => this.ui.copyEmail(t.contact.copied) },
      { id: 'github', group: g.links, label: a.github, hint: `@${PROFILE.githubHandle}`, icon: 'github', keywords: 'code repositories', run: () => this.ui.open(PROFILE.github) },
      { id: 'linkedin', group: g.links, label: a.linkedin, icon: 'linkedin', keywords: 'profile network', run: () => this.ui.open(PROFILE.linkedin) },
      { id: 'nusuk', group: g.links, label: `${t.work.projects[0].name} · ${t.work.appStore}`, icon: 'arrow-up-right', keywords: 'nusuk hajj umrah app store', run: () => this.ui.open(PROJECT_META.nusuk.appStore!) },
      { id: 'sawa-src', group: g.links, label: a.sawaSource, icon: 'github', keywords: 'sawa repository kotlin android', run: () => this.ui.open(PROJECT_META.sawa.github!) },
    ];
  });

  protected readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.commands();
    const terms = q.split(/\s+/);
    return this.commands().filter((c) => {
      const hay = `${c.label} ${c.hint ?? ''} ${c.group} ${c.keywords}`.toLowerCase();
      return terms.every((term) => hay.includes(term));
    });
  });

  protected readonly grouped = computed(() => {
    const out: { group: string; items: { cmd: Command; index: number }[] }[] = [];
    this.results().forEach((cmd, index) => {
      let g = out.find((x) => x.group === cmd.group);
      if (!g) out.push((g = { group: cmd.group, items: [] }));
      g.items.push({ cmd, index });
    });
    return out;
  });

  protected readonly activeId = computed(() => this.results()[this.cursor()]?.id ?? null);

  constructor() {
    effect(() => {
      if (this.ui.paletteOpen()) {
        this.lastFocus = document.activeElement as HTMLElement | null;
        this.query.set('');
        this.cursor.set(0);
        setTimeout(() => this.input()?.nativeElement.focus(), 20);
      } else if (this.lastFocus) {
        const el = this.lastFocus;
        this.lastFocus = null;
        setTimeout(() => el.isConnected && el.focus({ preventScroll: true }), 20);
      }
    });
  }

  protected onGlobalKey(e: KeyboardEvent): void {
    const target = e.target as HTMLElement;
    const typing = target.closest('input, textarea, [contenteditable="true"]') && !target.closest('.palette');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.ui.paletteOpen.update((o) => !o);
    } else if (e.key === '/' && !typing && !this.ui.paletteOpen() && !this.ui.caseStudy()) {
      e.preventDefault();
      this.ui.paletteOpen.set(true);
    }
  }

  protected onKey(e: KeyboardEvent): void {
    const n = this.results().length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.move(n ? (this.cursor() + 1) % n : 0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.move(n ? (this.cursor() - 1 + n) % n : 0);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = this.results()[this.cursor()];
      if (cmd) this.run(cmd);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.ui.paletteOpen.set(false);
    } else if (e.key === 'Tab') {
      e.preventDefault(); // focus stays in the search field
    }
  }

  protected onInput(value: string): void {
    this.query.set(value);
    this.cursor.set(0);
  }

  protected move(i: number): void {
    this.cursor.set(i);
    queueMicrotask(() => this.list()?.nativeElement.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: 'nearest' }));
  }

  protected run(cmd: Command): void {
    this.ui.paletteOpen.set(false);
    // Let the palette close before running (so focus/scroll land correctly).
    setTimeout(() => cmd.run(), 30);
  }
}
