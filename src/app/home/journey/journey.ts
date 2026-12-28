import { Component } from '@angular/core';

import { Picture } from '../../scenes/picture';
import { ACCEPTING, APPLYING, BEGINNING, COMPLETING, REPORTING } from '../../scenes/scenes';

@Component({
  selector: 'app-journey',
  imports: [Picture],
  template: `
    <ol>
      @for (stage of stages; track stage.name) {
        <li>
          <app-picture class="unveil" [scene]="stage.scene" sizes="(width < 56rem) 100vw, 60vw" />
          <h3>{{ stage.name }}</h3>
          <p>{{ stage.story }}</p>
        </li>
      }
    </ol>
  `,
  styleUrl: './journey.css',
})
export class Journey {
  protected readonly stages = [
    {
      name: 'التقديم',
      story: 'يختار الطالب فرصة تناسب تخصصه ومدينته، ويُرفق خطاب الجامعة والسجل الأكاديمي بالطلب.',
      scene: APPLYING,
    },
    {
      name: 'القبول',
      story: 'تراجع الجهة الملف في صفحة واحدة، وتقبل الطالب أو تعتذر، ويصله ردها في حينه.',
      scene: ACCEPTING,
    },
    {
      name: 'المباشرة',
      story: 'يؤكد الطالب مباشرته من جواله في اليوم الأول، فيصل العلم إلى مشرفه الجامعي.',
      scene: BEGINNING,
    },
    {
      name: 'التقارير',
      story: 'يكتب الطالب تقريره كل أسبوع، وتوقّع الجهة ساعاته، ويعتمد المشرف الاثنين معًا.',
      scene: REPORTING,
    },
    {
      name: 'التقييم',
      story: 'تقيّم الجهة أداء المتدرب في أربعة بنود، وتصل الدرجة إلى الجامعة، ويُغلق الملف.',
      scene: COMPLETING,
    },
  ];
}
