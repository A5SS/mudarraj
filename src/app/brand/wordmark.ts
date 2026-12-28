import { Component } from '@angular/core';

@Component({
  selector: 'app-wordmark',
  template: `
    <svg viewBox="34 -84 294 114" role="img" aria-label="مدرّج">
      <g fill="none" stroke="currentColor" stroke-width="18">
        <path d="M283 -9H319V-45H283V-9H205" />
        <path d="M205 -45H247V-9" />
        <path d="M181 -45V21H137" />
        <path d="M122 -45H43V21H122" />
      </g>
      <path fill="currentColor" d="M82 -21h18v18h-18z" />
      <path fill="none" stroke="currentColor" stroke-width="7" d="M196 -81v14h-24v-14m12 0v14" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      block-size: 1em;
      aspect-ratio: 294 / 114;
    }

    svg {
      display: block;
    }
  `,
})
export class Wordmark {}
