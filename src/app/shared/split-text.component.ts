import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Splits text into words that slide up one after another when revealed. */
@Component({
  selector: 'app-split',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@for (w of words(); track $index) {<span class="split-word" aria-hidden="true"><span [style.--d.ms]="delay() + $index * step()">{{ w }}</span></span>{{ ' ' }}}<span class="visually-hidden">{{ text() }}</span>`,
  styles: `:host { display: inline; }`,
})
export class SplitTextComponent {
  readonly text = input.required<string>();
  readonly delay = input(0);
  readonly step = input(60);
  readonly words = computed(() => this.text().split(/\s+/).filter(Boolean));
}
