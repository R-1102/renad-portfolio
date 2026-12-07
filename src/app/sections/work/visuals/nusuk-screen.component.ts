import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Content } from '../../../content/types';

/**
 * Nusuk, as a rough illustrative interface inspired by the app's current
 * design: warm gold light, a twilight prayer card with the sun's arc, and
 * soft white cards. Not the real app's screens, assets or logo.
 */
@Component({
  selector: 'app-nusuk-screen',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.dir]': "rtl() ? 'rtl' : 'ltr'" },
  templateUrl: './nusuk-screen.component.html',
  styleUrl: './nusuk-screen.component.scss',
})
export class NusukScreenComponent {
  readonly screen = input<'home' | 'permit' | 'prayer'>('home');
  readonly t = input.required<Content>();
  readonly rtl = input(false);
  protected readonly qr = Array.from({ length: 49 }, (_, i) => {
    const r = Math.floor(i / 7);
    const c = i % 7;
    const finder = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
    return finder || (i * 5 + r) % 3 === 0;
  });
}
