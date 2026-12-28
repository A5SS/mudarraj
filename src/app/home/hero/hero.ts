import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { OpportunityFilter } from '../../opportunities/opportunity-filter';
import { Picture } from '../../scenes/picture';
import { ENTRANCE } from '../../scenes/scenes';

@Component({
  selector: 'app-hero',
  imports: [OpportunityFilter, Picture, RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly entrance = ENTRANCE;
}
