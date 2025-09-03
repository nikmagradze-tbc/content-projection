import { Component, signal } from '@angular/core';
import {WidgetComponent} from './widget/widget';

@Component({
  selector: 'app-root',
  imports: [WidgetComponent],
  template: `
    <app-widget></app-widget>
  `,
})
export class App {
  protected readonly title = signal('content-projection');
}
