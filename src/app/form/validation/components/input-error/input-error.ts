import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { KeyValuePipe } from '@angular/common';
import { VALIDATION_ERROR_MESSAGES } from '@form/validation/validation';
import { ValidationErrors } from '@angular/forms';
import { Message } from 'primeng/message';

@Component({
  selector: 'input-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KeyValuePipe,
    Message
  ],
  template: `
    <p-message severity="error" size="small" variant="simple">
      @for (error of errors() | keyvalue; track error.key) {
        {{ $any(VALIDATION_ERROR_MESSAGES)[error.key] }}
      }
    </p-message>
  `
})
export class InputErrorComponent {
  public readonly VALIDATION_ERROR_MESSAGES = inject(VALIDATION_ERROR_MESSAGES);
  public readonly errors = input<ValidationErrors | undefined | null>(null);
}
