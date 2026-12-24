import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CATEGORIES } from '../../data/videos';
import { VideoService } from '../../services/video';
import { hasLettersValidator, makeId, uniqueTitleValidator } from '../../validators/video-validators';

// =========================================================
// TOPIC: REACTIVE FORMS
//
// React: one big useState object + one handleChange + if/else checks
//   inside handleSubmit + setError(...).
// Template-driven Angular (Comments, Home): the rules are written in the
//   HTML (required, minlength) and ngModel binds each box.
// REACTIVE Angular (this page): the WHOLE form is built in TypeScript.
//   The HTML only connects boxes to it with formControlName.
//   + every rule is in one place (easy to read and to unit test)
//   + the form knows, at every moment, value / valid / touched / errors
//   + fields can be added at run time (FormArray: the chapters list)
// =========================================================
@Component({
  selector: 'app-upload',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './upload.html',
})
export class Upload {
  private readonly videoService = inject(VideoService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder).nonNullable; // nonNullable: reset() gives '' not null

  protected readonly categories = CATEGORIES;
  protected readonly submitted = signal(false);
  protected readonly showDebug = signal(false);

  readonly form = this.fb.group({
    title: [
      '',
      [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(80),
        hasLettersValidator,
        uniqueTitleValidator(() => this.videoService.videos().map((v) => v.id)),
      ],
    ],
    description: ['', Validators.maxLength(500)],
    duration: ['', [Validators.required, Validators.pattern(/^\d{1,2}:[0-5]\d$/)]],
    category: [CATEGORIES[0]],
    tags: [''],
    visibility: ['public' as 'public' | 'private'],
    chapters: this.fb.array<string>([]), // starts empty, the user adds rows
  });

  // The form's value as a SIGNAL, for the live preview.
  // (valueChanges is an Observable: it emits on every key press.)
  protected readonly preview = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });

  get chapters(): FormArray {
    return this.form.controls.chapters;
  }

  addChapter(): void {
    this.chapters.push(this.fb.control('', Validators.pattern(/^\d{1,2}:[0-5]\d .+/)));
  }

  removeChapter(index: number): void {
    this.chapters.removeAt(index);
  }

  /** True when a field should show its error (after the user touched it, or pressed Upload). */
  showError(name: 'title' | 'duration' | 'description'): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const id = makeId(value.title);

    this.videoService.addVideo({
      id,
      title: value.title.trim(),
      channel: 'CodeCampus',
      views: '0',
      age: 'just now',
      duration: value.duration,
      isNew: true,
      likes: 0,
      category: value.category,
      visibility: value.visibility,
      description: value.description.trim() || 'No description yet.',
      chapters: value.chapters.filter(Boolean),
      tags: value.tags
        .split(',')
        .map((t) => t.trim().replace(/^#/, ''))
        .filter(Boolean),
      comments: [],
    });
    this.router.navigate(['/watch', id]); // React: navigate(`/watch/${id}`)
  }
}
