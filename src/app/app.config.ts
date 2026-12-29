import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  importProvidersFrom,
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

// Global application providers (error handling, routing, HTTP client, and ng-bootstrap)
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Register app routes defined in app.routes.ts
    provideRouter(routes),
    // Enable HttpClient for API calls (used by Usersdata service)
    provideHttpClient(),
    // Enable ng-bootstrap directives (e.g. ngbCollapse in the navbar)
    importProvidersFrom(NgbModule),
  ],
};
