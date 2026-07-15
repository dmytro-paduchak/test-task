import { Component } from '@angular/core';
import { BaseControl, dynamicControlProvider, sharedDynamicControlDeps } from '@form/components/base-control';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'text-input',
  imports: [...sharedDynamicControlDeps, InputTextModule],
  viewProviders: [dynamicControlProvider],
  template: `
    <div class="flex justify-center mb-2">
      <p-iftalabel>
        <input pInputText [id]="config().id" [formControl]="formControl" [invalid]="isInvalid()"/>
        <label [for]="config().id">{{ config().label }}</label>
      </p-iftalabel>
    </div>
  `
})
export class TextInputComponent extends BaseControl {
}
