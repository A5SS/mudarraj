import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { Logo } from './brand/logo';
import { PARTIES } from './placement/parties';
import { SiteHeader } from './shell/site-header';
import { SITE_LINKS } from './shell/site-links';

@Component({
  selector: 'app-root',
  imports: [Logo, RouterLink, RouterOutlet, SiteHeader],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly links = SITE_LINKS;
  protected readonly parties = PARTIES;
}
