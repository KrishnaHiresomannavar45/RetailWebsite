<<<<<<< HEAD
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
=======
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
>>>>>>> 8b274f79ed19fb4e8eadb0d54198a05f456a179a

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
<<<<<<< HEAD

  providers: [

    provideRouter(routes),

    provideHttpClient()

  ]

};
=======
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
>>>>>>> 8b274f79ed19fb4e8eadb0d54198a05f456a179a
