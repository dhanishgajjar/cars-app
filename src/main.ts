import { bootstrapApplication } from '@angular/platform-browser';
import { initAll } from 'govuk-frontend';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .then(() => initAll())
  .catch((err) => console.error(err));
