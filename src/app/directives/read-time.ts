import { Directive, ElementRef, afterRenderEffect, inject, input, output, signal } from '@angular/core';

// =========================================================
// TOPIC: Creating a directive to calculate the read time for articles.
//
// A DIRECTIVE adds behaviour to an element that ALREADY exists.
// (A component brings its own template. A directive has no template.)
//
// Usage (pages/articles/articles.html):
//   <div appReadTime #rt="readTime" [wordsPerMinute]="200"> ...article text... </div>
//   <span>{{ rt.minutes() }} min read</span>
//
// How it works:
//   1. inject(ElementRef) gives us the element the directive sits on (the "host").
//   2. After Angular has drawn the text, we count the words in host.textContent.
//   3. minutes = words / wordsPerMinute, rounded UP (minimum 1).
//   4. We keep it in a signal (so the template can show it) AND emit it
//      through an output (so a parent can react to it).
//
// exportAs: 'readTime' lets the template grab the directive with #rt="readTime".
// =========================================================
@Directive({
  selector: '[appReadTime]',
  exportAs: 'readTime',
})
export class ReadTime {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Average adult reading speed. Students can pass 100 for technical text. */
  readonly wordsPerMinute = input(200);

  /** Fires with the number of minutes every time it is (re)calculated. */
  readonly readTimeChange = output<number>();

  readonly words = signal(0);
  readonly minutes = signal(0);

  constructor() {
    // afterRenderEffect = run AFTER Angular has updated the screen, and again
    // whenever a signal it reads (wordsPerMinute) changes. We must wait for the
    // render: before it, the article text is not in the element yet.
    afterRenderEffect(() => {
      const text = this.host.nativeElement.textContent ?? '';
      const words = countWords(text);
      const minutes = Math.max(1, Math.ceil(words / this.wordsPerMinute()));
      this.words.set(words);
      if (minutes !== this.minutes()) {
        this.minutes.set(minutes);
        this.readTimeChange.emit(minutes);
      }
    });
  }
}

/** "  Hello   big world " -> 3.  Exported so it can be unit tested on its own. */
export function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed === '' ? 0 : trimmed.split(/\s+/).length;
}
