import { Component, computed, inject } from '@angular/core';

import { Placement } from '../placement/placement';

const DOCUMENTS = [
  { name: 'خطاب الجامعة', issuer: 'عمادة شؤون الطلاب', availableFrom: 0 },
  { name: 'السجل الأكاديمي', issuer: 'عمادة القبول والتسجيل', availableFrom: 0 },
  { name: 'إشعار القبول', issuer: 'جهة التدريب', availableFrom: 2 },
  { name: 'تقرير الأسبوع 6', issuer: 'الطالب', availableFrom: 3 },
  { name: 'التقييم النهائي', issuer: 'جهة التدريب', availableFrom: 5 },
];

@Component({
  selector: 'app-document-list',
  template: `
    <ul>
      @for (document of documents(); track document.name) {
        <li [class.available]="document.available">
          <strong>{{ document.name }}</strong>
          <span>{{ document.available ? document.issuer : 'لم يصدر بعد' }}</span>
        </li>
      }
    </ul>
  `,
  styles: `
    ul {
      display: grid;
      gap: 0.6rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0 1rem;
      padding: 0.75rem 1rem;
      border: 1px dashed var(--slate);
      color: var(--slate);
    }

    .available {
      border: 1px solid var(--foam);
      color: var(--ink);
      background: var(--foam);
    }

    span {
      font-size: var(--step-small);
    }
  `,
})
export class DocumentList {
  private readonly placement = inject(Placement);

  protected readonly documents = computed(() =>
    DOCUMENTS.map((document) => ({
      ...document,
      available: this.placement.progress() >= document.availableFrom,
    })),
  );
}
