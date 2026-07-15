import { Type } from '@angular/core';

export interface ControlConfig {
  id: string;
  type: 'text' | 'custom-rating' | 'checkbox';
  label: string;
  required: boolean;
  asyncValidators?: ['nameTaken'];
}

export type ControlsMap = {
  [T in ControlConfig['type']]: () => Promise<Type<any>>;
};
