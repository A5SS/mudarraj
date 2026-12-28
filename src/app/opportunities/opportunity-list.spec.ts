import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { OPPORTUNITIES } from './opportunity';
import { OpportunityList } from './opportunity-list';
import { REGIONS } from './regions';
import { TRAINING_FIELDS } from './training-fields';

async function render() {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(OpportunityList);
  await fixture.whenStable();
  const page: HTMLElement = fixture.nativeElement;

  const choose = async (index: number, value: string) => {
    const select = page.querySelectorAll('select')[index];
    select.value = value;
    select.dispatchEvent(new Event('change'));
    await fixture.whenStable();
  };

  return { fixture, page, choose };
}

describe('OpportunityList', () => {
  it('narrows the list by field and city', async () => {
    const { page, choose } = await render();

    await choose(0, 'الهندسة');
    await choose(1, 'حقل');

    expect(page.querySelectorAll('h3')).toHaveLength(1);
    expect(page.querySelector('h3')?.textContent).toContain('صيانة محطات التحلية');
  });

  it('has an opportunity for every field in every city', () => {
    const offered = new Set(OPPORTUNITIES.map(({ field, city }) => `${field} ${city}`));
    const cities = REGIONS.flatMap((region) => region.cities);

    expect(offered.size).toBe(cities.length * TRAINING_FIELDS.length);
  });

  it('starts from the first page again when the search changes', async () => {
    const { fixture, page, choose } = await render();

    page.querySelector<HTMLButtonElement>('.more')?.click();
    await fixture.whenStable();
    expect(page.querySelectorAll('h3')).toHaveLength(15);

    await choose(1, 'أبها');
    expect(page.querySelectorAll('h3')).toHaveLength(5);
  });
});
