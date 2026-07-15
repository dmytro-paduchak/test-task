import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ControlConfig } from '@form/types/form.types';
import { AsyncPipe, NgComponentOutlet } from '@angular/common';
import { ControlOutlet } from '@form/services/controls-outlet';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'dynamic-form',
  template: `
    <form [formGroup]="form()" class="">
      @for (control of controlsConfig(); track control.id) {
        <ng-container
          [ngComponentOutlet]="controlOutlet.component(control.type) | async"
          [ngComponentOutletInputs]="{
             config: control
          }"/>
      }
      <button pButton type="submit">
        Submit
      </button>
    </form>
  `,
  imports: [ReactiveFormsModule, ButtonModule, NgComponentOutlet, AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormComponent {
  public readonly controlsConfig = input.required<ControlConfig[]>();
  public readonly form = input.required<FormGroup>();
  public readonly controlOutlet = inject(ControlOutlet);
}
