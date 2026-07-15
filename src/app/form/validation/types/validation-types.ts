import { Validators } from '@angular/forms';

// export type AngularValidators = keyof Omit<typeof Validators, 'prototype' | 'compose' | 'composeAsync'>
export type AngularValidators = keyof Pick<typeof Validators, 'required'> | 'nameTaken'


export type ErrorMessagesMap = {
  [key in AngularValidators]: string;
};
