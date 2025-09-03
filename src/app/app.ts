import { Component } from '@angular/core';
import {WidgetContentDirective} from './widget-content';
import {WidgetComponent} from './widget/widget';
import {WeatherContentComponent} from './weather/weather-content';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WidgetContentDirective, WidgetComponent, WeatherContentComponent],
  template: `
    <app-widget>
      <i slot="action-icon">🔄</i>
      <ng-container ngProjectAs="[header]">
        <div class="widget-title">Weather Forecast</div>
        <div class="widget-sub-title">Currently in Vienna, Austria</div>
      </ng-container>

      <app-weather-content *appWidgetContent />

    </app-widget>
  `
})
export class App {

}
