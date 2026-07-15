import { Injectable, Type } from '@angular/core';
import { ControlsMap } from '@form/types/form.types';
import { from, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ControlOutlet {
  private readonly lazyControlComponents: ControlsMap = {
    text: () => import('../components/controls/text-input/text-input').then(c => c.TextInputComponent),
    checkbox: () => import('../components/controls/checkbox-input/checkbox-input').then(c => c.CheckboxInputComponent),
    'custom-rating': () => import('../components/controls/custom-rating-input/custom-rating-input').then(c => c.CustomRatingInputComponent)
  };
  private readonly loadedControlComponents = new Map<string, Type<any>>();

  public component(controlType: keyof ControlsMap) {
    const loadedComponent = this.loadedControlComponents.get(controlType);
    if (loadedComponent) {
      return of(loadedComponent);
    }
    return from(this.lazyControlComponents[controlType]()).pipe(
      tap(comp => this.loadedControlComponents.set(controlType, comp))
    );
  }
}
