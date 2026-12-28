import { Component, computed, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { Stairs } from '../brand/stairs';
import { TRAINING_FIELDS } from '../opportunities/training-fields';
import { PARTIES } from '../placement/parties';
import { Placement } from '../placement/placement';
import { COMPLETION_NOTICES, Party, PLACEMENT_STEPS } from '../placement/placement-steps';
import { DocumentList } from './document-list';
import { EvaluationForm } from './evaluation-form';
import { HoursLog } from './hours-log';
import { OpportunityTerms } from './opportunity-terms';
import { TraineeTable } from './trainee-table';

const TRAINING_STARTED = 3;
const EVALUATION_DUE = 4;

@Component({
  selector: 'app-portal-page',
  imports: [
    DocumentList,
    EvaluationForm,
    HoursLog,
    OpportunityTerms,
    RouterLink,
    RouterLinkActive,
    Stairs,
    TraineeTable,
  ],
  templateUrl: './portal-page.html',
  styleUrl: './portal-page.css',
})
export class PortalPage {
  protected readonly placement = inject(Placement);

  readonly party = input.required<Party>();

  protected readonly parties = PARTIES;
  protected readonly stepNames = PLACEMENT_STEPS.map(({ name }) => name);

  protected readonly profile = computed(() => this.profileOf(this.party()));
  protected readonly notice = computed(
    () => (this.placement.pending()?.notices ?? COMPLETION_NOTICES)[this.party()],
  );
  protected readonly awaited = computed(() => {
    const step = this.placement.pending();
    return step && this.profileOf(step.actor);
  });

  protected readonly report = computed(
    () =>
      TRAINING_FIELDS.find(({ name }) => name === this.placement.opportunity().field)?.weeklyReport,
  );
  protected readonly training = computed(() => this.placement.progress() >= TRAINING_STARTED);
  protected readonly evaluating = computed(() => this.placement.progress() >= EVALUATION_DUE);

  private profileOf(party: Party) {
    return PARTIES.find((profile) => profile.party === party);
  }
}
