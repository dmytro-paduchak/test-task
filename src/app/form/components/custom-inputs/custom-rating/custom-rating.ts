import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, Injector, input, model, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, NgControl, ReactiveFormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';

export type CustomRatingOptions = 1 | 2 | 3 | 4 | 5 | null;

@Component({
  selector: 'custom-rating',
  templateUrl: './custom-rating.html',
  imports: [RadioButtonModule, ReactiveFormsModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: CustomRatingComponent,
      multi: true
    }
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomRatingComponent implements OnChanges, ControlValueAccessor, OnInit {
  private readonly cd = inject(ChangeDetectorRef);
  public readonly value = model<CustomRatingOptions>(null);
  public readonly invalid = input<unknown>();

  //
  private readonly injector = inject(Injector);
  public ngControl?: NgControl;

  public ngOnInit() {
    queueMicrotask(() => {
      this.ngControl = this.injector.get(NgControl, undefined, { optional: true }) ?? undefined;
      this.cd.markForCheck();
    });
  }

  //

  public onChange: (newValue: CustomRatingOptions) => void = () => {
  };

  public onTouch: () => void = () => {
  };

  public ngOnChanges(changes: SimpleChanges) {
    if (changes['value']) {
      this.onChange(changes['value'].currentValue);
    }
  }

  public writeValue(obj: CustomRatingOptions) {
    this.value.set(obj);
    this.cd.markForCheck();
  }

  public registerOnChange(fn: any) {
    this.onChange = fn;
  }

  public registerOnTouched(fn: any) {
    this.onTouch = fn;
  }
}
