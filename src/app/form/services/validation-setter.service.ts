import { Injectable } from '@angular/core';
import { AsyncValidatorFn, ValidatorFn, Validators } from '@angular/forms';
import { ControlConfig } from '@form/types/form.types';
import { nameTakenValidator } from '@form/validation/validators/name-taken.validator';

@Injectable({
  providedIn: 'root'
})
export class ValidationSetterService {

  public resolveValidators({ required }: ControlConfig): ValidatorFn {
    if (required) {
      return Validators.required;
    }

    return Validators.nullValidator;
  }

  public resolveAsyncValidators({ asyncValidators }: ControlConfig): AsyncValidatorFn[] {
    if (!asyncValidators?.length) {
      return [];
    }

    return asyncValidators.map(name => {
      switch (name) {
        case 'nameTaken':
          return nameTakenValidator();
      }
    });
  }
}
