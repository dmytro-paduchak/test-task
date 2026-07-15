import { ControlContainer, FormGroupDirective, FormSubmittedEvent, NgControl, NgForm, StatusChangeEvent, TouchedChangeEvent } from '@angular/forms';
import { defer, EMPTY, filter, merge, startWith } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ComponentRef, DestroyRef, Directive, inject, inputBinding, OnInit, ViewContainerRef } from '@angular/core';
import { InputErrorComponent } from '@form/validation/components/input-error/input-error';
import { ErrorStateMatcher } from '@form/validation/services/error-state-matcher';

@Directive({
  selector: `
    [ngModel]:not([withoutValidationErrors]),
    [formControl]:not([withoutValidationErrors]),
    [formControlName]:not([withoutValidationErrors]),
    [formGroupName]:not([withoutValidationErrors]),
    [ngModelGroup]:not([withoutValidationErrors])
  `
})
export class DynamicValidatorMessage implements OnInit {
  public readonly container = inject(ViewContainerRef);
  private readonly ngControl = inject(NgControl, {
    self: true,
    optional: true
  }) || inject(ControlContainer, { self: true });
  private readonly errorStateMatcher = inject(ErrorStateMatcher);
  private readonly parentContainer = inject(ControlContainer, { optional: true });
  private readonly destroyRef = inject(DestroyRef);

  private componentRef: ComponentRef<InputErrorComponent> | null = null;
  private statusChanges$ = defer(() => this.ngControl.control?.events ?? EMPTY).pipe(
    filter(e => e instanceof StatusChangeEvent)
  );
  private touchedChanges$ = defer(() => this.ngControl.control?.events ?? EMPTY).pipe(
    filter(e => e instanceof TouchedChangeEvent)
  );
  private formSubmitted$ = defer(() => this.form?.control?.events ?? EMPTY).pipe(
    filter(e => e instanceof FormSubmittedEvent)
  );

  public ngOnInit() {
    queueMicrotask(() => {
      if (!this.ngControl.control) {
        throw Error(`No control model for ${this.ngControl.name} control...`);
      }
      merge(
        this.statusChanges$,
        this.touchedChanges$,
        this.formSubmitted$
      ).pipe(
        startWith(this.ngControl.control.status),
        takeUntilDestroyed(this.destroyRef)
      ).subscribe(() => {
        if (this.errorStateMatcher.isErrorVisible(this.ngControl.control, this.form)) {
          if (!this.componentRef) {
            this.componentRef = this.container.createComponent(InputErrorComponent, {
              bindings: [
                inputBinding('errors', () => this.ngControl.errors)
              ]
            });
          }
          this.componentRef.changeDetectorRef.markForCheck();
        } else {
          this.componentRef?.destroy();
          this.componentRef = null;
        }
      });
    });
  }

  get form() {
    return this.parentContainer?.formDirective as NgForm | FormGroupDirective | null;
  }
}
