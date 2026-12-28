import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-stairs',
  template: `
    <ol>
      @for (step of steps(); track step; let index = $index) {
        <li
          [class.reached]="index <= standing()"
          [attr.aria-current]="index === standing() ? 'step' : null"
          [style.--level]="index + 1"
        >
          {{ step }}
        </li>
      }
    </ol>
    <span class="across" [style.--at]="standing()" aria-hidden="true">
      <span class="up"></span>
    </span>
  `,
  styleUrl: './stairs.css',
  host: { '[style.--count]': 'steps().length' },
})
export class Stairs {
  readonly steps = input.required<readonly string[]>();
  readonly current = input.required<number>();

  protected readonly standing = computed(() => Math.min(this.current(), this.steps().length - 1));
}
