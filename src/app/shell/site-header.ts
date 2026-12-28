import { Component, ElementRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Logo } from '../brand/logo';
import { PARTIES } from '../placement/parties';
import { SITE_LINKS } from './site-links';

@Component({
  selector: 'app-site-header',
  imports: [Logo, RouterLink],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
  host: {
    '(document:click)': 'closeFromOutside($event)',
    '(document:keydown.escape)': 'open.set(false)',
  },
})
export class SiteHeader {
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;

  protected readonly links = SITE_LINKS;
  protected readonly parties = PARTIES;
  protected readonly open = signal(false);

  protected toggle(): void {
    this.open.update((open) => !open);
  }

  protected closeFromOutside({ target }: Event): void {
    if (!this.element.contains(target as Node)) {
      this.open.set(false);
    }
  }
}
