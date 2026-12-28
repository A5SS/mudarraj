import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Placement } from '../placement/placement';
import { Party } from '../placement/placement-steps';
import { PortalPage } from './portal-page';

async function open(party: Party, progress = 0) {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const placement = TestBed.inject(Placement);
  Array.from({ length: progress }).forEach(() => placement.advance());

  const fixture = TestBed.createComponent(PortalPage);
  fixture.componentRef.setInput('party', party);
  await fixture.whenStable();
  return { fixture, page: fixture.nativeElement as HTMLElement };
}

describe('PortalPage', () => {
  it('points the student to the host once the application is sent', async () => {
    const { fixture, page } = await open('student');

    page.querySelector<HTMLButtonElement>('.task button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('.task a')?.getAttribute('href')).toBe('/portals/host');
  });

  it('opens the evaluation only after the reports are approved', async () => {
    const { page } = await open('host', 4);

    expect(page.querySelector('app-evaluation-form')).not.toBeNull();
  });

  it('adds up the marks as the host changes them', async () => {
    const { fixture, page } = await open('host', 4);

    page.querySelectorAll<HTMLInputElement>('input')[0].click();
    await fixture.whenStable();

    expect(page.querySelector('app-evaluation-form p')?.textContent).toContain('14 من 20');
  });
});
