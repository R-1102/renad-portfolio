import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { prefersReducedMotion, storage } from './storage';

export type Theme = 'light' | 'dark';

interface ViewTransitionDoc {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
}

/** Light / dark theme with a circular "lights on" reveal where supported. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly theme = signal<Theme>(this.initial());

  constructor() {
    this.apply(this.theme());
    // Follow the OS setting until the visitor makes an explicit choice.
    const mq = globalThis.matchMedia?.('(prefers-color-scheme: dark)');
    mq?.addEventListener?.('change', (e) => {
      if (!storage.get('theme')) this.set(e.matches ? 'dark' : 'light', false);
    });
  }

  toggle(origin?: { x: number; y: number }): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    const vt = this.doc as unknown as ViewTransitionDoc;

    if (!vt.startViewTransition || prefersReducedMotion()) {
      this.set(next);
      return;
    }

    const x = origin?.x ?? innerWidth - 40;
    const y = origin?.y ?? 34;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = vt.startViewTransition.call(this.doc, () => this.set(next));
    transition.ready
      .then(() => {
        this.doc.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => {});
  }

  private set(theme: Theme, persist = true): void {
    this.theme.set(theme);
    this.apply(theme);
    if (persist) storage.set('theme', theme);
  }

  private apply(theme: Theme): void {
    this.doc.documentElement.dataset['theme'] = theme;
    this.doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0c0d' : '#f5f5f1');
  }

  private initial(): Theme {
    const fromDom = this.doc.documentElement.dataset['theme'];
    if (fromDom === 'light' || fromDom === 'dark') return fromDom;
    const saved = storage.get('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
