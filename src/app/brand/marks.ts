import { Component, computed, input } from '@angular/core';

import { HIGHEST_MARK } from '../placement/evaluation';

@Component({
  selector: 'app-marks',
  template: `
    @for (step of steps(); track step) {
      <span [class.earned]="step <= mark()"></span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: end;
      gap: 3px;
    }

    span {
      inline-size: 0.75rem;
      block-size: 1.4rem;
      background: rgb(7 51 59 / 0.18);
    }

    .earned {
      background: var(--deep-sea);
    }
  `,
  host: {
    role: 'img',
    '[attr.aria-label]': 'mark() + " من " + highest()',
  },
})
export class Marks {
  readonly mark = input.required<number>();
  readonly highest = input(HIGHEST_MARK);

  protected readonly steps = computed(() =>
    Array.from({ length: this.highest() }, (_, index) => index + 1),
  );
}
