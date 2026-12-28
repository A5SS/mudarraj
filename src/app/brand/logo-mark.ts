import { Component } from '@angular/core';

@Component({
  selector: 'app-logo-mark',
  template: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <path
        d="M96 0V96H0V72H24V48H48V24H72V0Z M32 0H64V16H40V40H16V64H0V32H32Z"
        fill="currentColor"
      />
      <path class="trainee" d="M0 0H24V24H0Z" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      block-size: 1em;
      aspect-ratio: 1;
    }

    svg {
      display: block;
    }

    .trainee {
      fill: var(--sand);
    }
  `,
})
export class LogoMark {}
