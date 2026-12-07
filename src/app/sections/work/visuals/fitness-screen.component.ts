import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, effect, inject, input, signal } from '@angular/core';
import { Exercise, FitnessContent, FitnessScreenKind } from '../../../content/types';
import { prefersReducedMotion } from '../../../core/storage';

type Pt = [number, number];
interface Pose {
  /** Polylines drawn as bones. */
  chains: Pt[][];
  /** Joints drawn as dots. */
  joints: Pt[];
  /** Index of joints that carry the form check (highlighted when wrong). */
  hot: number[];
  floor?: number;
  prop?: 'barbell' | 'dumbbell';
}

/**
 * Fitness Tracker interface, redrawn in a clean, Sawa-like style.
 * The original graduation-project app was built with Kivy; this component is
 * an illustrative redesign of the same flows, not a screenshot.
 * In "live" mode it simulates the real rep logic: a rep is counted on every
 * down→up transition, as correct or wrong depending on form.
 */
@Component({
  selector: 'app-fitness-screen',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './fitness-screen.component.html',
  styleUrl: './fitness-screen.component.scss',
  host: { '[class.dark]': "dark() || screen() === 'live' || screen() === 'welcome'", '[attr.dir]': "rtl() ? 'rtl' : 'ltr'" },
})
export class FitnessScreenComponent {
  readonly screen = input.required<FitnessScreenKind>();
  readonly t = input.required<FitnessContent>();
  readonly exercise = input<Exercise>('squat');
  readonly bad = input(false);
  readonly level = input(0);
  readonly dark = input(false);
  readonly rtl = input(false);
  /** Live mode only: simulate reps. */
  readonly autoplay = input(true);

  protected readonly stage = signal<'up' | 'down'>('up');
  protected readonly reps = signal(3);
  protected readonly wrong = signal(0);

  protected readonly ui = computed(() => this.t().ui);
  protected readonly ex = computed(() => this.t().exercises[this.exercise()]);
  protected readonly target = computed(() => this.t().levels[this.level()] ?? this.t().levels[0]);
  protected readonly pose = computed(() => poseFor(this.exercise(), this.stage(), this.bad()));
  protected readonly paths = computed(() => this.pose().chains.map((c) => 'M' + c.map((p) => p.join(' ')).join(' L')));
  protected readonly bars = [42, 64, 50, 78, 58, 88, 70];
  /** Push-ups are horizontal, so crop tighter to keep the figure large. */
  protected readonly viewBox = computed(() => (this.exercise() === 'pushup' ? '18 70 176 130' : '0 20 200 236'));
  protected readonly heroBox = computed(() => (this.exercise() === 'pushup' ? '24 104 168 82' : '20 24 160 230'));

  constructor() {
    const destroyRef = inject(DestroyRef);
    let timer: ReturnType<typeof setInterval> | undefined;
    effect(() => {
      // Restart the simulation whenever exercise or form changes.
      this.exercise();
      const bad = this.bad();
      const live = this.screen() === 'live' && this.autoplay();
      clearInterval(timer);
      this.stage.set('up');
      this.reps.set(bad ? 2 : 3);
      this.wrong.set(bad ? 1 : 0);
      if (!live || prefersReducedMotion()) return;
      timer = setInterval(() => {
        const next = this.stage() === 'up' ? 'down' : 'up';
        if (next === 'up') {
          if (this.bad()) this.wrong.update((w) => w + 1);
          else this.reps.update((r) => (r >= this.target().reps ? 1 : r + 1));
          if (this.wrong() > 9) this.wrong.set(1);
        }
        this.stage.set(next);
      }, 1100);
    });
    destroyRef.onDestroy(() => clearInterval(timer));
  }
}

/* ---------- Simple stick-figure poses (viewBox 0 0 200 260) ---------- */
function poseFor(ex: Exercise, stage: 'up' | 'down', bad: boolean): Pose {
  const down = stage === 'down';
  switch (ex) {
    case 'pushup': {
      // Side view, body horizontal; wrong form = hips sagging.
      const sh: Pt = [62, down ? 150 : 128];
      const head: Pt = [44, down ? 146 : 122];
      const hip: Pt = [122, bad ? (down ? 176 : 160) : down ? 156 : 140];
      const knee: Pt = [152, bad ? (down ? 172 : 160) : down ? 162 : 152];
      const ankle: Pt = [182, 168];
      const elbow: Pt = down ? [84, 164] : [64, 150];
      const wrist: Pt = [64, 172];
      return { chains: [[head, sh, hip, knee, ankle], [sh, elbow, wrist]], joints: [head, sh, elbow, wrist, hip, knee, ankle], hot: [4], floor: 174 };
    }
    case 'squat': {
      // Front view; wrong form = knees caving in.
      const y = down ? 38 : 0;
      const head: Pt = [100, 44 + y];
      const ls: Pt = [78, 78 + y];
      const rs: Pt = [122, 78 + y];
      const lh: Pt = [86, 138 + y * 0.9];
      const rh: Pt = [114, 138 + y * 0.9];
      const spread = down ? (bad ? 8 : 34) : bad ? 6 : 18;
      const lk: Pt = [100 - spread - 6, 186 + y * 0.35];
      const rk: Pt = [100 + spread + 6, 186 + y * 0.35];
      const la: Pt = [74, 236];
      const ra: Pt = [126, 236];
      const le: Pt = [70, 110 + y];
      const re: Pt = [130, 110 + y];
      const lw: Pt = [84, 128 + y];
      const rw: Pt = [116, 128 + y];
      return {
        chains: [
          [ls, rs],
          [ls, lh, rh, rs],
          [lh, lk, la],
          [rh, rk, ra],
          [ls, le, lw],
          [rs, re, rw],
        ],
        joints: [head, ls, rs, lh, rh, lk, rk, la, ra, le, re],
        hot: [5, 6],
        floor: 240,
      };
    }
    default: {
      // Side view curl; wrong form = elbow drifting forward (loose upper arm).
      const head: Pt = [96, 44];
      const sh: Pt = [96, 78];
      const hip: Pt = [96, 146];
      const knee: Pt = [98, 194];
      const ankle: Pt = [96, 240];
      const elbow: Pt = bad ? [124, 120] : [98, 128];
      const wrist: Pt = down ? (bad ? [150, 140] : [126, 156]) : bad ? [140, 84] : [124, 96];
      return {
        chains: [[head, sh, hip, knee, ankle], [sh, elbow, wrist]],
        joints: [head, sh, elbow, wrist, hip, knee, ankle],
        hot: [2],
        floor: 244,
        prop: ex === 'barbell' ? 'barbell' : 'dumbbell',
      };
    }
  }
}
