import { ApplicationConfig } from '@angular/core';
import {
  provideRouter,
  withInMemoryScrolling
} from '@angular/router';
import { routes } from './app.routes';
import { environment } from '../environments/environment';
import { provideDdr } from 'ddr-ng/providers/config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      })),
    provideDdr({
      theme: {
        name: 'ddr-light'
      },
      translate: {
        path: `${environment.urlData}/i18n/`,
        language: 'en',
        availableLanguages: [
          { label: 'English', value: 'en' },
          { label: 'Español', value: 'es' }
        ]
      }
    })
  ]
}; 
