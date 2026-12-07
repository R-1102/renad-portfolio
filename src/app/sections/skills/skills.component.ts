import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { I18nService } from '../../core/i18n.service';
import { EVIDENCE_ORDER, SKILLS } from '../../content/profile';
import { EvidenceId, SkillTier } from '../../content/types';
import { RevealDirective } from '../../shared/reveal.directive';
import { SplitTextComponent } from '../../shared/split-text.component';

/**
 * Capability map: technologies grouped by discipline, each tied to the
 * evidence that backs it. Hover/focus a technology to trace it to the work;
 * hover a piece of work to light up the technologies it used.
 */
@Component({
  selector: 'app-skills',
  imports: [RevealDirective, SplitTextComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly t = this.i18n.t;
  private readonly map = viewChild<ElementRef<HTMLElement>>('map');

  protected readonly tiers: SkillTier[] = ['production', 'applied', 'growing'];
  protected readonly evidenceIds = EVIDENCE_ORDER;
  protected readonly activeSkill = signal<string | null>(null);
  protected readonly activeEvidence = signal<EvidenceId | null>(null);
  protected readonly paths = signal<string[]>([]);
  protected readonly box = signal({ w: 0, h: 0 });

  protected readonly categories = computed(() =>
    this.t().skills.categories.map((c, i) => ({ name: c.name, items: SKILLS.filter((s) => s.category === i) })),
  );
  protected readonly counts = computed(() => {
    const out: Record<SkillTier, number> = { production: 0, applied: 0, growing: 0 };
    for (const s of SKILLS) out[s.tier]++;
    return out;
  });
  /** Evidence lit by the current hover. */
  protected readonly litEvidence = computed<Set<EvidenceId>>(() => {
    const sk = this.activeSkill();
    if (sk) return new Set(SKILLS.find((s) => s.id === sk)?.evidence ?? []);
    const ev = this.activeEvidence();
    return ev ? new Set([ev]) : new Set();
  });
  /** Skills lit by the current hover. */
  protected readonly litSkills = computed<Set<string>>(() => {
    const ev = this.activeEvidence();
    if (ev) return new Set(SKILLS.filter((s) => s.evidence.includes(ev)).map((s) => s.id));
    const sk = this.activeSkill();
    return sk ? new Set([sk]) : new Set();
  });
  protected readonly anyActive = computed(() => !!this.activeSkill() || !!this.activeEvidence());
  protected readonly status = computed(() => {
    const sk = this.activeSkill();
    const t = this.t().skills;
    if (sk) {
      const s = SKILLS.find((x) => x.id === sk)!;
      return s.evidence.length ? `${sk}: ${t.usedIn} ${s.evidence.map((e) => t.evidence[e]).join(', ')}` : `${sk}: ${t.noEvidence}`;
    }
    const ev = this.activeEvidence();
    if (ev) return `${t.evidence[ev]}: ${[...this.litSkills()].join(', ')}`;
    return '';
  });

  protected enterSkill(id: string): void {
    this.activeEvidence.set(null);
    this.activeSkill.set(id);
    this.draw();
  }
  protected enterEvidence(id: EvidenceId): void {
    this.activeSkill.set(null);
    this.activeEvidence.set(id);
    this.draw();
  }
  protected leave(): void {
    this.activeSkill.set(null);
    this.activeEvidence.set(null);
    this.paths.set([]);
  }
  /** Touch: tap toggles. Mouse: hover already did the work, so a click keeps it lit. */
  protected tapSkill(id: string): void {
    if (this.activeSkill() === id && !this.hoverable()) this.leave();
    else this.enterSkill(id);
  }
  protected tapEvidence(id: EvidenceId): void {
    if (this.activeEvidence() === id && !this.hoverable()) this.leave();
    else this.enterEvidence(id);
  }
  private hoverable(): boolean {
    return matchMedia('(hover: hover)').matches;
  }

  /** Draws curves between lit technologies and lit evidence. Desktop layouts only. */
  private draw(): void {
    const root = this.map()?.nativeElement;
    if (!root || innerWidth < 960) {
      this.paths.set([]);
      return;
    }
    const base = root.getBoundingClientRect();
    this.box.set({ w: base.width, h: base.height });
    const rtl = this.i18n.isRtl();
    const out: string[] = [];
    const ev = [...this.litEvidence()];
    const sk = [...this.litSkills()];
    for (const s of sk) {
      const a = root.querySelector<HTMLElement>(`[data-skill="${CSS.escape(s)}"]`)?.getBoundingClientRect();
      if (!a) continue;
      for (const e of ev) {
        const b = root.querySelector<HTMLElement>(`[data-evidence="${e}"]`)?.getBoundingClientRect();
        if (!b) continue;
        const x1 = (rtl ? a.left : a.right) - base.left;
        const y1 = a.top + a.height / 2 - base.top;
        const x2 = (rtl ? b.right : b.left) - base.left;
        const y2 = b.top + b.height / 2 - base.top;
        const dx = (x2 - x1) * 0.5;
        out.push(`M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`);
      }
    }
    this.paths.set(out);
  }
}
