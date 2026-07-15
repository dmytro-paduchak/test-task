import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export type RequiredIfConfig = {
  targetId: string;
  dependsOnId: string;
  requiredWhen: (dependsOnValue: unknown) => boolean;
}

export function requiredIfValidator(config: RequiredIfConfig): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const target = group.get(config.targetId);
    const dependsOn = group.get(config.dependsOnId);

    if (!target || !dependsOn) {
      return null;
    }

    const shouldBeRequired = config.requiredWhen(dependsOn.value);
    const isEmpty = target.value == null || target.value === '';

    if (shouldBeRequired && isEmpty) {
      target.setErrors({
        ...target.errors,
        required: true
      });
    }

    if (!shouldBeRequired && target.hasError('required')) {
      const error = { ...target.errors };
      delete error['required'];
      target.setErrors(Object.keys(error).length ? error : null);
    }

    return null;
  };
}
