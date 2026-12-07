import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** A minimal, brand-neutral smartphone frame. Content is projected. */
@Component({
  selector: 'app-phone',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.dark]': 'dark()' },
  template: `<div class="frame"><div class="screen"><ng-content /></div><span class="island" aria-hidden="true"></span></div>`,
  styles: `
    :host { --pw: 220px; display: block; width: var(--pw); flex: none; }
    .frame {
      position: relative; aspect-ratio: 9 / 19.2; border-radius: calc(var(--pw) * 0.16);
      padding: calc(var(--pw) * 0.03);
      background: linear-gradient(145deg, #2a2b2e, #0d0e10 60%, #232427);
      box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08), 0 1px 1px rgb(0 0 0 / .2), 0 30px 60px -20px rgb(0 0 0 / .35), 0 60px 120px -40px rgb(0 0 0 / .3);
    }
    :host-context([data-theme='dark']) .frame { box-shadow: inset 0 0 0 1px rgb(255 255 255 / .1), 0 30px 60px -20px rgb(0 0 0 / .7); }
    .screen { position: relative; height: 100%; overflow: hidden; border-radius: calc(var(--pw) * 0.13); background: #fff; isolation: isolate; }
    :host(.dark) .screen { background: #141414; }
    .island { position: absolute; top: calc(var(--pw) * 0.055); left: 50%; width: 30%; height: calc(var(--pw) * 0.075); translate: -50% 0; border-radius: 99px; background: #050505; z-index: 3; }
  `,
})
export class PhoneComponent {
  readonly dark = input(false);
}
