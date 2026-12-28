import { ViewportScroller } from '@angular/common';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import {
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
} from '@angular/router';

import { routes } from './app.routes';
import { provideSceneLoader } from './scenes/scene-loader';

const STICKY_HEADER_HEIGHT = 72;

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() => inject(ViewportScroller).setOffset([0, STICKY_HEADER_HEIGHT])),
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideSceneLoader(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withPreloading(PreloadAllModules),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
  ],
};
