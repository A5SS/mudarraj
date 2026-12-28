import { Component, inject } from '@angular/core';

import { OpportunitySearch } from './opportunity-search';
import { REGIONS } from './regions';
import { TRAINING_FIELDS } from './training-fields';

@Component({
  selector: 'app-opportunity-filter',
  template: `
    <label>
      المجال
      <select #fieldChoice (change)="search.field.set(fieldChoice.value)">
        <option value="">كل المجالات</option>
        @for (option of fields; track option) {
          <option [value]="option" [selected]="option === search.field()">{{ option }}</option>
        }
      </select>
    </label>
    <label>
      المدينة
      <select #cityChoice (change)="search.city.set(cityChoice.value)">
        <option value="">كل المدن</option>
        @for (region of regions; track region.name) {
          <optgroup [label]="region.name">
            @for (option of region.cities; track option) {
              <option [value]="option" [selected]="option === search.city()">{{ option }}</option>
            }
          </optgroup>
        }
      </select>
    </label>
  `,
  styleUrl: './opportunity-filter.css',
})
export class OpportunityFilter {
  protected readonly search = inject(OpportunitySearch);
  protected readonly fields = TRAINING_FIELDS.map(({ name }) => name);
  protected readonly regions = REGIONS;
}
