import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Upload } from './upload';
import { VideoService } from '../../services/video';

// Reactive forms are easy to test: the rules live in TypeScript, so we can
// set values and read .valid / .errors WITHOUT touching the HTML.
describe('Upload (reactive form)', () => {
  let component: Upload;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Upload);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('starts invalid (title and duration are required)', () => {
    expect(component.form.valid).toBe(false);
    expect(component.form.controls.title.hasError('required')).toBe(true);
  });

  it('rejects a short title', () => {
    component.form.controls.title.setValue('Hi');
    expect(component.form.controls.title.hasError('minlength')).toBe(true);
  });

  it('rejects a title that already exists (custom validator)', () => {
    // The check compares URL ids: "HTML Basics!" -> "html-basics", which is taken.
    component.form.controls.title.setValue('HTML Basics!');
    expect(component.form.controls.title.hasError('duplicate')).toBe(true);
  });

  it('checks the duration pattern', () => {
    component.form.controls.duration.setValue('5 minutes');
    expect(component.form.controls.duration.valid).toBe(false);
    component.form.controls.duration.setValue('05:40');
    expect(component.form.controls.duration.valid).toBe(true);
  });

  it('adds and removes chapter rows (FormArray)', () => {
    component.addChapter();
    component.addChapter();
    expect(component.chapters.length).toBe(2);
    component.removeChapter(0);
    expect(component.chapters.length).toBe(1);
  });

  it('saves a valid video and opens its watch page', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    component.form.patchValue({ title: 'Angular Signals', duration: '12:30', tags: '#angular, signals' });
    component.submit();

    const saved = TestBed.inject(VideoService).findById('angular-signals');
    expect(saved?.tags).toEqual(['angular', 'signals']);
    expect(navigate).toHaveBeenCalledWith(['/watch', 'angular-signals']);
  });
});
