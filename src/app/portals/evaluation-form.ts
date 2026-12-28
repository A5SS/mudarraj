import { Component, inject, input } from '@angular/core';

import { Evaluation, HIGHEST_MARK } from '../placement/evaluation';

@Component({
  selector: 'app-evaluation-form',
  template: `
    @for (criterion of evaluation.criteria(); track criterion.name; let index = $index) {
      <fieldset [disabled]="locked()">
        <legend>{{ criterion.name }}</legend>
        <div>
          @for (mark of marks; track mark) {
            <label [class.earned]="mark <= criterion.mark">
              <input
                type="radio"
                class="visually-hidden"
                [name]="'criterion-' + index"
                [checked]="mark === criterion.mark"
                (change)="evaluation.rate(index, mark)"
              />
              {{ mark }}
            </label>
          }
        </div>
      </fieldset>
    }
    <p>المجموع {{ evaluation.total() }} من {{ evaluation.highest }}</p>
  `,
  styles: `
    fieldset {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      margin: 0;
      padding: 0.75rem 0;
      border: 0;
      border-block-end: 1px solid var(--line);
    }

    legend {
      float: inline-start;
      padding: 0;
      font-weight: 600;
    }

    div {
      display: flex;
      gap: 4px;
    }

    label {
      position: relative;
      display: grid;
      place-items: center;
      inline-size: 2.5rem;
      block-size: 2.75rem;
      font-weight: 600;
      background: var(--foam);
      cursor: pointer;
    }

    .earned {
      color: var(--white);
      background: var(--shallow);
    }

    label:has(:focus-visible) {
      outline: 3px solid var(--sand);
      outline-offset: 2px;
    }

    :disabled label {
      cursor: default;
    }

    p {
      padding-block-start: 1rem;
      font-weight: 700;
      color: var(--sea);
    }
  `,
})
export class EvaluationForm {
  protected readonly evaluation = inject(Evaluation);

  readonly locked = input(false);

  protected readonly marks = Array.from({ length: HIGHEST_MARK }, (_, index) => index + 1);
}
