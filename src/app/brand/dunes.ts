import { Component } from '@angular/core';

@Component({
  selector: 'app-dunes',
  template: `
    <svg class="far" viewBox="0 0 2400 200" preserveAspectRatio="none">
      <path
        d="M0 96C150 20 260 30 400 84S720 170 860 110 1080 40 1200 96C1350 20 1460 30 1600 84S1920 170 2060 110 2280 40 2400 96V200H0Z"
      />
    </svg>
    <svg class="middle" viewBox="0 0 2400 200" preserveAspectRatio="none">
      <path
        d="M0 120C120 170 230 160 370 104S640 40 790 92 1050 90 1200 120C1320 170 1430 160 1570 104S1840 40 1990 92 2250 90 2400 120V200H0Z"
      />
    </svg>
    <svg class="near" viewBox="0 0 2400 200" preserveAspectRatio="none">
      <path
        d="M0 150C200 96 340 100 520 146S840 190 960 170 1090 176 1200 150C1400 96 1540 100 1720 146S2040 190 2160 170 2290 176 2400 150V200H0Z"
      />
    </svg>
  `,
  styleUrl: './dunes.css',
  host: { 'aria-hidden': 'true' },
})
export class Dunes {}
