import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';

/**
 * The hero's signature visual: a software system drawn as four stacked
 * layers (interface → domain → data → platform) in CSS 3D. Packets of data
 * travel between layers; the stack tilts toward the cursor and pulls apart
 * on hover so each layer can be inspected.
 */
@Component({
  selector: 'app-system-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './system-stack.component.html',
  styleUrl: './system-stack.component.scss',
  host: { '[class.exploded]': 'exploded()', '[class.pre]': '!ready()', '[class.settled]': 'settled()' },
})
export class SystemStackComponent {
  readonly layers = input.required<{ name: string; detail: string }[]>();
  readonly caption = input('');
  readonly ready = input(true);
  readonly settled = input(true);

  protected readonly active = signal<number | null>(null);
  protected readonly exploded = signal(false);
  /** Bottom → top for rendering order. */
  protected readonly plates = computed(() =>
    this.layers()
      .map((l, i) => ({ ...l, index: i, z: this.layers().length - 1 - i }))
      .reverse(),
  );
  protected readonly rows = [0, 1, 2, 3, 4, 5].map((r) => ({ y: 14 + r * 12.5, w: 12 + ((r * 17) % 30), accent: r === 2 }));
  protected readonly cells = Array.from({ length: 9 }, (_, c) => ({ x: 12 + (c % 3) * 27, y: 12 + Math.floor(c / 3) * 27, accent: c === 4 }));
  protected readonly beams = [
    { x: 24, y: 30, d: 0 },
    { x: 68, y: 58, d: 1.3 },
    { x: 40, y: 78, d: 2.4 },
    { x: 80, y: 22, d: 3.1 },
  ];

  protected setActive(i: number | null): void {
    this.active.set(i);
  }
}
