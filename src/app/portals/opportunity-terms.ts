import { Component, computed, inject } from '@angular/core';

import { Placement } from '../placement/placement';

@Component({
  selector: 'app-opportunity-terms',
  template: `
    <dl>
      @for (term of terms(); track term.name) {
        <div>
          <dt>{{ term.name }}</dt>
          <dd>{{ term.value }}</dd>
        </div>
      }
    </dl>
  `,
  styles: `
    dl {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1px;
      margin: 0;
      background: var(--line);
    }

    div {
      padding: 1.1rem 0;
      background: var(--white);
    }

    div:nth-child(even) {
      padding-inline-start: 1.5rem;
    }

    dt {
      font-size: var(--step-small);
      color: var(--slate);
    }

    dd {
      margin: 0;
      font-size: 1.2rem;
      font-weight: 600;
    }
  `,
})
export class OpportunityTerms {
  private readonly placement = inject(Placement);

  protected readonly terms = computed(() => {
    const { title, host, field, city, weeks, seats } = this.placement.opportunity();

    return [
      { name: 'الفرصة', value: title },
      { name: 'الجهة', value: host },
      { name: 'المجال', value: field },
      { name: 'المدينة', value: city },
      { name: 'المدة', value: `${weeks} أسبوعًا` },
      { name: 'المقاعد', value: seats },
    ];
  });
}
