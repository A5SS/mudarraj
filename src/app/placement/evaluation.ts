import { computed, Injectable, signal } from '@angular/core';

export const HIGHEST_MARK = 5;

const CRITERIA = ['الالتزام بالدوام', 'جودة العمل', 'العمل مع الفريق', 'سرعة التعلّم'];
const SUGGESTED_MARKS = [5, 4, 5, 4];

@Injectable({ providedIn: 'root' })
export class Evaluation {
  private readonly marks = signal(SUGGESTED_MARKS);

  readonly criteria = computed(() =>
    CRITERIA.map((name, index) => ({ name, mark: this.marks()[index] })),
  );
  readonly total = computed(() => this.marks().reduce((sum, mark) => sum + mark, 0));
  readonly highest = CRITERIA.length * HIGHEST_MARK;

  rate(criterion: number, mark: number): void {
    this.marks.update((marks) => marks.with(criterion, mark));
  }
}
