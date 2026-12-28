import { Component } from '@angular/core';

import { LogoMark } from './logo-mark';
import { Wordmark } from './wordmark';

@Component({
  selector: 'app-logo',
  imports: [LogoMark, Wordmark],
  template: `
    <app-logo-mark />
    <span class="names">
      <app-wordmark />
      <span class="latin" lang="en" dir="ltr" aria-hidden="true">Mudarraj</span>
    </span>
  `,
  styles: `
    :host {
      display: inline-flex;
      gap: 0.24em;
      font-size: 3rem;
      line-height: 1;
    }

    .names {
      display: grid;
      align-content: space-between;
      justify-items: start;
    }

    app-wordmark {
      font-size: 0.62em;
    }

    .latin {
      font-size: 0.26em;
      font-weight: 600;
      line-height: 1;
      letter-spacing: 0.02em;
    }
  `,
})
export class Logo {}
