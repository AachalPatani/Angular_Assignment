import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  importProvidersFrom,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

// Global application providers (error handling, routing, and ng-bootstrap)
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Register app routes defined in app.routes.ts
    provideRouter(routes),
    // Enable ng-bootstrap directives (e.g. ngbCollapse in the navbar)
    importProvidersFrom(NgbModule),
  ],
};
