import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  importProvidersFrom,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { provideToastr } from 'ngx-toastr';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

// Global application providers (error listeners, routing, HTTP client, Bootstrap, and toastr)
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Configure routes defined in app.routes.ts
    provideRouter(routes),
    // Enable HttpClient for JSON Server API calls
    provideHttpClient(),
    // Register ng-bootstrap module
    importProvidersFrom(NgbModule),
    // Configure ngx-toastr notifications
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
  ],
};
