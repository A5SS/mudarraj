import { TestBed } from '@angular/core/testing';

import { OPPORTUNITIES } from '../opportunities/opportunity';
import { Placement } from './placement';
import { PLACEMENT_STEPS } from './placement-steps';

describe('Placement', () => {
  let placement: Placement;

  beforeEach(() => (placement = TestBed.inject(Placement)));

  it('hands the file from one party to the next', () => {
    const actors = PLACEMENT_STEPS.map(() => {
      const actor = placement.pending()?.actor;
      placement.advance();
      return actor;
    });

    expect(actors).toEqual(['student', 'host', 'student', 'supervisor', 'host']);
  });

  it('stays closed after the final evaluation', () => {
    PLACEMENT_STEPS.forEach(() => placement.advance());
    placement.advance();

    expect(placement.progress()).toBe(PLACEMENT_STEPS.length);
    expect(placement.pending()).toBeUndefined();
  });

  it('starts a new file when another opportunity is chosen', () => {
    placement.advance();
    placement.choose(OPPORTUNITIES[2]);

    expect(placement.opportunity()).toBe(OPPORTUNITIES[2]);
    expect(placement.progress()).toBe(0);
  });
});
