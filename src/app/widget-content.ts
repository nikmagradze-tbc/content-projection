import { Directive, TemplateRef, inject } from '@angular/core';

@Directive({
  selector: '[appWidgetContent]',
})
export class WidgetContentDirective {
  tpl = inject(TemplateRef)
}
