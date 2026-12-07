import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { PROFILE } from '../content/profile';
import { CaseSlug, SectionId } from '../content/types';

/** Projects with a full case study, in display order. */
export const CASE_SLUGS: CaseSlug[] = ['sawa', 'fitness'];
const SLUGS = CASE_SLUGS;

/** Cross-cutting UI state: command palette, case-study overlay, toasts. */
@Injectable({ providedIn: 'root' })
export class UiService {
  private readonly doc = inject(DOCUMENT);

  readonly paletteOpen = signal(false);
  readonly caseStudy = signal<CaseSlug | null>(null);
  readonly toast = signal<{ id: number; text: string } | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;
  private returnFocus: HTMLElement | null = null;

  constructor() {
    // Deep links: #case-sawa opens the Sawa case study.
    const fromHash = () => {
      const m = /^#case-([a-z]+)$/.exec(location.hash);
      const slug = m && (SLUGS as string[]).includes(m[1]) ? (m[1] as CaseSlug) : null;
      if (slug !== this.caseStudy()) this.caseStudy.set(slug);
    };
    addEventListener('popstate', fromHash);
    addEventListener('hashchange', fromHash);
    queueMicrotask(fromHash);
  }

  openCase(slug: CaseSlug): void {
    this.returnFocus = this.doc.activeElement as HTMLElement | null;
    this.paletteOpen.set(false);
    this.caseStudy.set(slug);
    try {
      history.pushState(null, '', `#case-${slug}`);
    } catch {
      /* sandboxed */
    }
  }

  closeCase(): void {
    if (!this.caseStudy()) return;
    this.caseStudy.set(null);
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch {
      /* sandboxed */
    }
    const el = this.returnFocus;
    this.returnFocus = null;
    setTimeout(() => el?.focus?.({ preventScroll: true }), 50);
  }

  stepCase(dir: 1 | -1): void {
    const cur = this.caseStudy();
    if (!cur) return;
    const next = SLUGS[(SLUGS.indexOf(cur) + dir + SLUGS.length) % SLUGS.length];
    this.caseStudy.set(next);
    try {
      history.replaceState(null, '', `#case-${next}`);
    } catch {
      /* sandboxed */
    }
  }

  scrollTo(id: SectionId): void {
    this.caseStudy() && this.closeCase();
    this.paletteOpen.set(false);
    const el = id === 'top' ? this.doc.body : this.doc.getElementById(id);
    el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    const focusTarget = this.doc.getElementById(`${id}-title`);
    if (focusTarget) setTimeout(() => focusTarget.focus({ preventScroll: true }), 600);
  }

  notify(text: string): void {
    clearTimeout(this.toastTimer);
    this.toast.set({ id: Date.now(), text });
    this.toastTimer = setTimeout(() => this.toast.set(null), 2600);
  }

  async copyEmail(message: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      this.notify(message);
    } catch {
      this.notify(PROFILE.email);
    }
  }

  open(url: string): void {
    const a = this.doc.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
  }
}
