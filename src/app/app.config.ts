import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeEnIn from '@angular/common/locales/en-IN';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';

// Teach Angular how Indians write numbers and dates: 12,00,000 (not 1,200,000).
registerLocaleData(localeEnIn);

// =========================================================
// The app's PROVIDERS: the "settings" for Dependency Injection.
// React: wrappers in App.jsx  (<ThemeProvider><BrowserRouter>...</BrowserRouter>)
// Angular: a list of providers here. No wrapper components.
// =========================================================
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // /watch/:videoId  ->  fills the page's  videoId = input()  automatically
      withComponentInputBinding(),
      // React needed a ScrollToHash component for #trending / #comments links,
      // and to start each new page at the top. Angular's router does both:
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // A smooth cross-fade between pages (browser View Transitions API).
      withViewTransitions(),
    ),
    // DI in action: every number and date pipe in the app now uses en-IN.
    { provide: LOCALE_ID, useValue: 'en-IN' },
  ],
};
