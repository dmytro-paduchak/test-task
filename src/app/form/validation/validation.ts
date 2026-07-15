import { ErrorMessagesMap } from '@form/validation/types/validation-types';
import { InjectionToken } from '@angular/core';

export const ERROR_MESSAGES: ErrorMessagesMap = {
  required: 'required',
  nameTaken: 'Ця назва вже зайнята'
};

export const VALIDATION_ERROR_MESSAGES = new InjectionToken<ErrorMessagesMap>(`Validation Messages in Translate`, {
  providedIn: 'root',
  factory: () => ERROR_MESSAGES
});
