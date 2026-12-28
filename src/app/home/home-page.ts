import { Component } from '@angular/core';

import { Dunes } from '../brand/dunes';
import { OpportunityList } from '../opportunities/opportunity-list';
import { Picture } from '../scenes/picture';
import { DESK, HISMA } from '../scenes/scenes';
import { Fields } from './fields/fields';
import { Hero } from './hero/hero';
import { Inbox } from './inbox/inbox';
import { Journey } from './journey/journey';
import { Portals } from './portals/portals';
import { QUESTIONS } from './questions';
import { Week } from './week/week';

@Component({
  selector: 'app-home-page',
  imports: [Dunes, Fields, Hero, Inbox, Journey, OpportunityList, Picture, Portals, Week],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected readonly desk = DESK;
  protected readonly hisma = HISMA;
  protected readonly questions = QUESTIONS;
}
