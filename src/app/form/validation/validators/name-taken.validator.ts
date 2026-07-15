import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, of, timer } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

export function nameTakenValidator(): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const value = (control.value ?? '').toString().trim().toLowerCase();

    if (!value) {
      return of(null);
    }

    return timer(1000).pipe(
      switchMap(() => of(['test'].includes(value))),
      map(taken => (taken ? { nameTaken: true } : null))
    );
  };
}
