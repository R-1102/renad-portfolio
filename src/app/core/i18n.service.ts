import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { AR } from '../content/ar';
import { EN } from '../content/en';
import { Content, Lang } from '../content/types';
import { storage } from './storage';

/** Holds the active language and exposes the matching content as a signal. */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly doc = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly lang = signal<Lang>(this.initial());
  readonly t = computed<Content>(() => (this.lang() === 'ar' ? AR : EN));
  readonly dir = computed(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly isRtl = computed(() => this.lang() === 'ar');

  constructor() {
    effect(() => {
      const lang = this.lang();
      const root = this.doc.documentElement;
      root.lang = lang;
      root.dir = this.dir();
      storage.set('lang', lang);
      const t = this.t();
      this.title.setTitle(t.meta.title);
      this.meta.updateTag({ name: 'description', content: t.meta.description });
    });
  }

  toggle(): void {
    this.lang.update((l) => (l === 'en' ? 'ar' : 'en'));
  }

  private initial(): Lang {
    const fromDom = this.doc.documentElement.lang;
    if (fromDom === 'ar' || fromDom === 'en') return fromDom;
    return storage.get('lang') === 'ar' ? 'ar' : 'en';
  }
}
