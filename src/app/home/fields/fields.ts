import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { OpportunitySearch } from '../../opportunities/opportunity-search';
import { TRAINING_FIELDS } from '../../opportunities/training-fields';
import { Picture } from '../../scenes/picture';
import { ACCOUNTING, ENGINEERING, HUMAN_RESOURCES, TECHNOLOGY } from '../../scenes/scenes';

const FIELDS = [
  { name: 'تقنية المعلومات', scene: TECHNOLOGY },
  { name: 'الهندسة', scene: ENGINEERING },
  { name: 'الموارد البشرية', scene: HUMAN_RESOURCES },
  { name: 'المحاسبة', scene: ACCOUNTING },
];

@Component({
  selector: 'app-fields',
  imports: [Picture, RouterLink],
  template: `
    @for (field of fields; track field.name) {
      <a routerLink="/" fragment="opportunities" (click)="search.show(field.name)">
        <app-picture [scene]="field.scene" sizes="(width < 56rem) 50vw, 25vw" />
        <strong>{{ field.name }}</strong>
        <span>{{ field.roles }}</span>
      </a>
    }
  `,
  styleUrl: './fields.css',
})
export class Fields {
  protected readonly search = inject(OpportunitySearch);
  protected readonly fields = FIELDS.map((entry) => ({
    ...entry,
    roles: TRAINING_FIELDS.find(({ name }) => name === entry.name)
      ?.roles.slice(0, 2)
      .map(({ title }) => title)
      .join('، '),
  }));
}
