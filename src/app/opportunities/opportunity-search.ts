import { computed, Injectable, signal } from '@angular/core';

import { OPPORTUNITIES } from './opportunity';

@Injectable({ providedIn: 'root' })
export class OpportunitySearch {
  readonly field = signal('');
  readonly city = signal('');

  readonly matches = computed(() =>
    OPPORTUNITIES.filter(
      ({ field, city }) =>
        (!this.field() || field === this.field()) && (!this.city() || city === this.city()),
    ),
  );

  show(field: string): void {
    this.field.set(field);
    this.city.set('');
  }
}
