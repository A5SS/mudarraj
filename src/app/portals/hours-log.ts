import { Component, input } from '@angular/core';

import { WEEK_HOURS, WORKDAYS } from '../placement/timesheet';

@Component({
  selector: 'app-hours-log',
  template: `
    <table>
      <thead>
        <tr>
          <th scope="col">اليوم</th>
          <th scope="col">الحضور</th>
          <th scope="col">الانصراف</th>
          <th scope="col">الساعات</th>
        </tr>
      </thead>
      <tbody>
        @for (day of days; track day.name) {
          <tr>
            <th scope="row">{{ day.name }}</th>
            <td>{{ day.arrival }}</td>
            <td>{{ day.departure }}</td>
            <td>{{ day.hours }}</td>
          </tr>
        }
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" colspan="3">{{ signature() }}</th>
          <td>{{ total }}</td>
        </tr>
      </tfoot>
    </table>
  `,
  styleUrl: './records.css',
})
export class HoursLog {
  readonly signature = input('مجموع الأسبوع، موقّع من الجهة');

  protected readonly days = WORKDAYS;
  protected readonly total = WEEK_HOURS;
}
