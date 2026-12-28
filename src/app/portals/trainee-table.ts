import { Component, computed, inject, input } from '@angular/core';

import { Marks } from '../brand/marks';
import { Placement } from '../placement/placement';
import { Party, PLACEMENT_STEPS } from '../placement/placement-steps';
import { TRAINEES } from './trainees';

@Component({
  selector: 'app-trainee-table',
  imports: [Marks],
  template: `
    <table>
      <thead>
        <tr>
          <th scope="col">المتدرب</th>
          <th scope="col">الفرصة</th>
          <th scope="col">المرحلة</th>
        </tr>
      </thead>
      <tbody>
        @for (trainee of trainees(); track trainee.name) {
          <tr [class.current]="$first">
            <th scope="row">{{ trainee.name }}</th>
            <td>{{ trainee.place }}</td>
            <td>
              <span class="stage">
                <app-marks [mark]="trainee.progress" />
                {{ trainee.stage }}
              </span>
            </td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styleUrl: './records.css',
})
export class TraineeTable {
  private readonly placement = inject(Placement);

  readonly viewer = input.required<Party>();

  protected readonly trainees = computed(() =>
    [
      {
        name: 'صاحب هذا الملف',
        place: this.placement.opportunity().title,
        progress: this.placement.progress(),
      },
      ...TRAINEES.filter(({ seenBy }) => seenBy.includes(this.viewer())),
    ].map((trainee) => ({
      ...trainee,
      stage: PLACEMENT_STEPS.at(trainee.progress)?.name ?? 'مكتمل',
    })),
  );
}
