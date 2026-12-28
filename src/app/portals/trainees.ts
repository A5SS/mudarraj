import { Party } from '../placement/placement-steps';

export interface Trainee {
  readonly name: string;
  readonly place: string;
  readonly progress: number;
  readonly seenBy: readonly Party[];
}

export const TRAINEES: readonly Trainee[] = [
  { name: 'ريم', place: 'الأرشفة والتوثيق', progress: 4, seenBy: ['host'] },
  { name: 'فهد', place: 'السلامة المهنية', progress: 3, seenBy: ['host', 'supervisor'] },
  { name: 'جود', place: 'تحليل البيانات', progress: 5, seenBy: ['supervisor'] },
  { name: 'تركي', place: 'الدعم الفني والشبكات', progress: 1, seenBy: ['supervisor'] },
];
