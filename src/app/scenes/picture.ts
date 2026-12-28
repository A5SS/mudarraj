import { NgOptimizedImage } from '@angular/common';
import { booleanAttribute, Component, computed, input } from '@angular/core';

import { Scene } from './scenes';

@Component({
  selector: 'app-picture',
  imports: [NgOptimizedImage],
  template: `
    <img
      fill
      [ngSrc]="scene().source"
      [loaderParams]="{ fallback: smallest() }"
      [ngSrcset]="scene().widths"
      [sizes]="sizes()"
      [alt]="scene().description"
      [priority]="priority()"
    />
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      overflow: hidden;
    }

    img {
      object-fit: cover;
      object-position: var(--focus, center);
    }

    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        :host(.unveil) img {
          animation: approach linear both;
          animation-timeline: view();
        }
      }
    }

    @keyframes approach {
      from {
        transform: scale(1.14);
      }
    }
  `,
})
export class Picture {
  readonly scene = input.required<Scene>();
  readonly sizes = input('100vw');
  readonly priority = input(false, { transform: booleanAttribute });

  protected readonly smallest = computed(() => parseInt(this.scene().widths, 10));
}
