import { Directive, inject, input, OnInit, StaticProvider } from '@angular/core';
import { ControlConfig } from '@form/types/form.types';
import { ControlContainer, FormControl, FormGroupDirective, isFormGroup, ReactiveFormsModule } from '@angular/forms';
import { ValidationSetterService } from '@form/services/validation-setter.service';
import { IftaLabelModule } from 'primeng/iftalabel';
import { DynamicValidatorMessage } from '@form/validation/directives/dynamic-validation-massage';
import { ErrorStateMatcher } from '@form/validation/services/error-state-matcher';

export const sharedDynamicControlDeps = [
  ReactiveFormsModule,
  IftaLabelModule,
  DynamicValidatorMessage
];

export const dynamicControlProvider: StaticProvider = {
  provide: ControlContainer,
  useFactory: () => inject(ControlContainer, { skipSelf: true })
};

@Directive()
export class BaseControl implements OnInit {
  public readonly config = input.required<ControlConfig>();
  protected readonly errorStateMatcher = inject(ErrorStateMatcher);
  protected readonly validationSetterService = inject(ValidationSetterService);
  protected readonly parentGroupDir = inject(ControlContainer);
  public readonly formControl = new FormControl();

  public isInvalid() {
    return this.errorStateMatcher.isErrorVisible(this.formControl, this.formDirective)
  }

  public ngOnInit() {
    this.formControl.setValidators(this.validationSetterService.resolveValidators(this.config()));
    this.formControl.setAsyncValidators(this.validationSetterService.resolveAsyncValidators(this.config()));

    if (isFormGroup(this.parentGroupDir.control)) {
      this.parentGroupDir.control.addControl(
        this.config().id,
        this.formControl
      );
    }
  }

  private get formDirective() {
    return this.parentGroupDir.formDirective as FormGroupDirective;
  }
}
