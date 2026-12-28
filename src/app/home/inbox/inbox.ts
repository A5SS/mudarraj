import { Component, computed, signal } from '@angular/core';

import { LogoMark } from '../../brand/logo-mark';
import { Picture } from '../../scenes/picture';
import { HISMA, PHONE } from '../../scenes/scenes';
import { COMPLETION_NOTICES, PLACEMENT_STEPS } from '../../placement/placement-steps';

const NOTICES = [
  ...PLACEMENT_STEPS.map(({ name, notices }) => ({ name, text: notices.student })),
  { name: 'اكتمال الملف', text: COMPLETION_NOTICES.student },
];

const ALREADY_RECEIVED = 2;

@Component({
  selector: 'app-inbox',
  imports: [LogoMark, Picture],
  templateUrl: './inbox.html',
  styleUrl: './inbox.css',
})
export class Inbox {
  private readonly received = signal(ALREADY_RECEIVED);

  protected readonly phone = PHONE;
  protected readonly wallpaper = HISMA;
  protected readonly notices = computed(() => NOTICES.slice(0, this.received()).reverse());
  protected readonly complete = computed(() => this.received() === NOTICES.length);

  protected receive(): void {
    this.received.update((count) => (this.complete() ? ALREADY_RECEIVED : count + 1));
  }
}
