import { Component } from '@angular/core';
import { BaseControl, dynamicControlProvider, sharedDynamicControlDeps } from '@form/components/base-control';
import { CustomRatingComponent } from '@form/components/custom-inputs/custom-rating/custom-rating';


@Component({
  selector: 'text-input',
  imports: [...sharedDynamicControlDeps, CustomRatingComponent],
  viewProviders: [dynamicControlProvider],
  template: `
    <custom-rating [formControl]="formControl" [invalid]="isInvalid()"></custom-rating>
  `
})
export class CustomRatingInputComponent extends BaseControl {
}
