import { Routes } from '@angular/router';

import { PARTIES } from './placement/parties';

export const routes: Routes = [
  {
    path: '',
    title: 'مدرّج، منصة التدريب التعاوني',
    loadComponent: () => import('./home/home-page').then((module) => module.HomePage),
  },
  {
    path: 'identity',
    title: 'الهوية البصرية، مدرّج',
    loadComponent: () => import('./identity/identity-page').then((module) => module.IdentityPage),
  },
  ...PARTIES.map(({ party, portal }) => ({
    path: `portals/${party}`,
    title: `${portal}، مدرّج`,
    data: { party },
    loadComponent: () => import('./portals/portal-page').then((module) => module.PortalPage),
  })),
  { path: '**', redirectTo: '' },
];
