import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.app-dark',
          cssLayer: {
            name: 'primeng',
            order: 'theme, base, primeng',
          },
        },
      },
      // لو معاك License Key حطه هنا:
      license:
        'eyJpZCI6Ijk4Y2ZkMjFmLWJjMGEtNDFkZC1iMTRjLTNkMzU1NGVlMzgwNiIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3ODU4NjI3NjcsImV4cCI6MTgxNzM5ODc2N30.FppJDXio_QAvqzFo_SItp9rChapUIMlcCFpfJ9_tBPT1hT4rRcrzRcEsSeq-X9_HxCce-4J3IPGOAU4HemJBCQ',
    }),
  ],
};
