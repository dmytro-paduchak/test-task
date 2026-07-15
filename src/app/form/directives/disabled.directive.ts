import { computed, Directive, model } from '@angular/core';

@Directive({
  host: {
    '[class.disabled]': 'disabled()',
    '[attr.disabled]': 'attrDisabled()'
  }
})
export class DisabledDirective {
  
  readonly disabled = model(false);
  
  readonly attrDisabled = computed(
    () => this.disabled() ? '' : null
  )
}