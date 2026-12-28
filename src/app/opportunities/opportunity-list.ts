import { Component, computed, inject, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Placement } from '../placement/placement';
import { OpportunityFilter } from './opportunity-filter';
import { OpportunitySearch } from './opportunity-search';

const FIRST_PAGE = 5;
const NEXT_PAGE = 10;

@Component({
  selector: 'app-opportunity-list',
  imports: [OpportunityFilter, RouterLink],
  templateUrl: './opportunity-list.html',
  styleUrl: './opportunity-list.css',
})
export class OpportunityList {
  protected readonly placement = inject(Placement);
  protected readonly search = inject(OpportunitySearch);

  private readonly visible = linkedSignal({
    source: this.search.matches,
    computation: () => FIRST_PAGE,
  });

  protected readonly shown = computed(() => this.search.matches().slice(0, this.visible()));

  protected showMore(): void {
    this.visible.update((count) => count + NEXT_PAGE);
  }
}
