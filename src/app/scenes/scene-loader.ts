import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';
import { Provider } from '@angular/core';

export function provideSceneLoader(): Provider {
  return {
    provide: IMAGE_LOADER,
    useValue: ({ src, width, loaderParams }: ImageLoaderConfig) =>
      `images/${src}-${width ?? loaderParams?.['fallback']}.webp`,
  };
}
