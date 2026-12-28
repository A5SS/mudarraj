import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PARTIES } from '../../placement/parties';
import { Picture } from '../../scenes/picture';
import { TABLET } from '../../scenes/scenes';

@Component({
  selector: 'app-portals',
  imports: [Picture, RouterLink],
  templateUrl: './portals.html',
  styleUrl: './portals.css',
})
export class Portals {
  protected readonly tablet = TABLET;
  protected readonly parties = PARTIES;
  protected readonly shown = signal(PARTIES[0]);
}
