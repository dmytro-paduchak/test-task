import { Component } from '@angular/core';
import { BaseControl, dynamicControlProvider, sharedDynamicControlDeps } from '@form/components/base-control';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  selector: 'text-input',
  imports: [...sharedDynamicControlDeps, CheckboxModule],
  viewProviders: [dynamicControlProvider],
  template: `
    <div class="flex justify-center mb-2">
      <div class="flex items-center gap-2 justify-center">
        <p-checkbox [formControl]="formControl" [binary]="true" [inputId]="config().id"/>
        <label [for]="config().id">{{ config().label }}</label>
      </div>
    </div>
  `
})
export class CheckboxInputComponent extends BaseControl {
}
