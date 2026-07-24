import { ApplicationConfig } from '@angular/core';
import { RouterModule } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

export const appConfig: ApplicationConfig = {
  providers: [
    RouterModule.forRoot(routes, { withComponentInputBinding: true }),
    provideAnimationsAsync(),
  ],
};
