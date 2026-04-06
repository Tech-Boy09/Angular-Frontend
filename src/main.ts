import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  document.documentElement.style.setProperty('--primary-color', savedTheme);
}

bootstrapApplication(App, appConfig)
  .catch(err => console.error(err));