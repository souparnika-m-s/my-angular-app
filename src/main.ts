import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';

import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h3>{{ title }}</h3>
    <p>Hello {{name}}!</p>
    <p>2 + 3 = {{2 + 3}}</p>
    <p>Upper: {{name.toUpperCase()}}</p>
    <button (click)="name = 'Souparnika'">Reset</button>`
})
class App {name = 'Angular'; title = "Templates&Interpolation"}

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
