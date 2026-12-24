import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Turn "React in 20 Minutes" into "react-in-20-minutes" (used in the URL).
// \p{L} = any letter (Telugu, Hindi...), \p{M} = vowel signs, \p{N} = digits.
export function makeId(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
    .replace(/(^-|-$)/g, '');
}

// =========================================================
// CUSTOM VALIDATORS for Reactive Forms.
// A validator is a function: (control) => null when OK, or an errors object.
// React: we wrote if (...) setError("...") by hand inside handleSubmit.
// =========================================================

/** The title must produce a usable id (not only symbols like "!!!"). */
export const hasLettersValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  control.value && makeId(control.value) === '' ? { noLetters: true } : null;

/** A FACTORY: we give it the list of existing ids, it gives back a validator. */
export function uniqueTitleValidator(existingIds: () => string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null =>
    existingIds().includes(makeId(control.value ?? '')) ? { duplicate: true } : null;
}
