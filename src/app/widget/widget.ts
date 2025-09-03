import { Component, contentChild, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {ButtonComponent} from '../button/button';
import {WidgetContentDirective} from '../widget-content';

@Component({
  selector: 'app-widget',
  standalone: true,
  imports: [ButtonComponent, NgTemplateOutlet, ButtonComponent],
  template: `
    <div class="widget-header">
      <ng-content select="[header]" />
      <app-button class="action">
        <ng-content ngProjectAs="[slot='icon']" select="[slot='action-icon']" />
      </app-button>
    </div>
    @if (!hidden()) {
      <div class="widget-content">
        <ng-container [ngTemplateOutlet]="content()?.tpl || noContent"></ng-container>
        <ng-template #noContent>
          <p class="no-content">No content...</p>
        </ng-template>
      </div>
    }
    <button (click)="hidden.set(!hidden())">Expand/Collapse</button>
  `,
})
export class WidgetComponent {
  hidden = signal(false);
  content = contentChild(WidgetContentDirective);
}
