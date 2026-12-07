import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SawaContent } from '../../../content/types';

export type SawaScreenKind = 'onboarding' | 'explore' | 'feed' | 'chat' | 'event' | 'badges' | 'communities';

/**
 * An illustrative wireframe of a Sawa screen, drawn in HTML with Sawa's real
 * brand colors and real string resources (EN / AR). It is deliberately
 * schematic so it is never mistaken for a product screenshot.
 */
@Component({
  selector: 'app-sawa-screen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sawa-screen.component.html',
  styleUrl: './sawa-screen.component.scss',
  host: { '[class.dark]': 'dark()', '[attr.dir]': "lang() === 'ar' ? 'rtl' : 'ltr'", '[attr.lang]': 'lang()' },
})
export class SawaScreenComponent {
  readonly screen = input.required<SawaScreenKind>();
  readonly lang = input<'en' | 'ar'>('en');
  readonly dark = input(false);
  readonly strings = input.required<SawaContent['strings']>();
  readonly live = input<{ from: 'a' | 'b'; text: string }[] | null>(null);
  readonly self = input<'a' | 'b'>('a');

  protected readonly s = computed(() => this.strings()[this.lang()]);
  protected readonly title = computed(() => {
    const s = this.s();
    switch (this.screen()) {
      case 'explore':
        return s.explore;
      case 'chat':
        return s.chats;
      case 'event':
        return s.upcoming;
      case 'badges':
        return s.editProfile;
      case 'communities':
        return s.myCommunities;
      default:
        return s.home;
    }
  });
  protected readonly communities = [
    { c: 'var(--sp)', w: 62 },
    { c: 'var(--ss)', w: 48 },
    { c: 'var(--sg)', w: 70 },
    { c: 'var(--sp)', w: 54 },
  ];
  protected readonly tabs = ['home', 'explore', 'chat', 'profile'] as const;
  protected readonly activeTab = computed(() => {
    switch (this.screen()) {
      case 'explore':
      case 'communities':
        return 'explore';
      case 'chat':
        return 'chat';
      case 'badges':
        return 'profile';
      default:
        return 'home';
    }
  });
}
