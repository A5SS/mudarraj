import { computed, Injectable, signal } from '@angular/core';

import { Opportunity, OPPORTUNITIES } from '../opportunities/opportunity';
import { PLACEMENT_STEPS } from './placement-steps';

@Injectable({ providedIn: 'root' })
export class Placement {
  private readonly completed = signal(0);
  private readonly chosen = signal<Opportunity>(OPPORTUNITIES[0]);

  readonly progress = this.completed.asReadonly();
  readonly opportunity = this.chosen.asReadonly();
  readonly pending = computed(() => PLACEMENT_STEPS.at(this.completed()));

  choose(opportunity: Opportunity): void {
    this.chosen.set(opportunity);
    this.completed.set(0);
  }

  advance(): void {
    this.completed.update((count) => Math.min(count + 1, PLACEMENT_STEPS.length));
  }

  restart(): void {
    this.completed.set(0);
  }
}
