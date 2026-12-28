import { Component } from '@angular/core';

import { WEEK_HOURS, WORKDAYS } from '../../placement/timesheet';

@Component({
  selector: 'app-week',
  templateUrl: './week.html',
  styleUrl: './week.css',
})
export class Week {
  protected readonly days = WORKDAYS;
  protected readonly total = WEEK_HOURS;
}
