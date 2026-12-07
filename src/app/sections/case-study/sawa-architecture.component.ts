import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { prefersReducedMotion } from '../../core/storage';
import { IconComponent } from '../../shared/icon.component';
import { PhoneComponent } from '../work/visuals/phone.component';
import { SawaScreenComponent } from '../work/visuals/sawa-screen.component';

type LayerId = 'ui' | 'domain' | 'data' | 'firebase';

/**
 * Interactive architecture explorer + message trace.
 * Select a layer to inspect it, or press "Send a message" to watch one
 * message travel UI → domain → data → Firebase and back to every member.
 */
@Component({
  selector: 'app-sawa-architecture',
  imports: [IconComponent, PhoneComponent, SawaScreenComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sawa-architecture.component.html',
  styleUrl: './sawa-architecture.component.scss',
})
export class SawaArchitectureComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  protected readonly selected = signal<LayerId>('domain');
  /** -1 = idle; otherwise index into the trace. */
  protected readonly step = signal(-1);
  protected readonly played = signal(false);
  private timer?: ReturnType<typeof setInterval>;

  protected readonly traceLayer = computed<LayerId | null>(() => (this.step() >= 0 ? this.t().sawa.trace[this.step()].layer : null));
  protected readonly focusLayer = computed<LayerId>(() => this.traceLayer() ?? this.selected());
  protected readonly layer = computed(() => this.t().sawa.layers.find((l) => l.id === this.focusLayer())!);
  protected readonly layerIndex = computed(() => this.t().sawa.layers.findIndex((l) => l.id === this.focusLayer()));
  protected readonly delivered = computed(() => this.step() >= this.t().sawa.trace.length - 1 || (this.played() && this.step() === -1));
  protected readonly messages = computed(() => {
    const all = this.t().sawa.chatDemo.messages;
    return this.delivered() ? all : all.slice(0, all.length - 1);
  });
  protected readonly typing = computed(() => this.step() >= 0 && this.step() < 4);
  protected readonly direction = computed(() => (this.step() >= 5 ? 'up' : 'down'));

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected play(): void {
    clearInterval(this.timer);
    this.played.set(false);
    this.step.set(0);
    const last = this.t().sawa.trace.length - 1;
    const speed = prefersReducedMotion() ? 2200 : 1250;
    this.timer = setInterval(() => {
      const next = this.step() + 1;
      if (next > last) {
        clearInterval(this.timer);
        this.played.set(true);
        setTimeout(() => this.step() === last && this.step.set(-1), 1600);
        return;
      }
      this.step.set(next);
    }, speed);
  }

  protected select(id: LayerId): void {
    if (this.step() >= 0) return;
    this.selected.set(id);
  }
}
