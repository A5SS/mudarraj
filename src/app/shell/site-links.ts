export interface SiteLink {
  readonly name: string;
  readonly path: string;
  readonly anchor?: string;
}

export const SITE_LINKS: readonly SiteLink[] = [
  { name: 'فرص التدريب', path: '/', anchor: 'opportunities' },
  { name: 'مراحل التدريب', path: '/', anchor: 'stages' },
  { name: 'الأسئلة', path: '/', anchor: 'questions' },
  { name: 'الهوية', path: '/identity' },
];
