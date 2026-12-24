import { DOCUMENT, Directive, inject, input } from '@angular/core';

// =========================================================
// TOPIC: Creating a directive that lets you VERTICALLY SCROLL to an element.
//
//     <a appScrollTo="comments">Jump to comments</a>
//     <button appScrollTo="top">Back to top</button>
//     <a appScrollTo="html-notes" [scrollOffset]="70">...</a>
//
// OLD (HTML): <a href="#comments"> jumps instantly (no animation).
// React: Footer had  onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}
//        copied wherever it was needed.
// Angular: write the behaviour ONCE as a directive, use it on any element.
// =========================================================
@Directive({
  selector: '[appScrollTo]',
  host: {
    '(click)': 'scroll($event)',
    '[attr.href]': "'#' + appScrollTo()", // still a real link (works with Ctrl+click, screen readers)
  },
})
export class ScrollTo {
  private readonly document = inject(DOCUMENT);

  /** id of the element to scroll to, or "top". */
  readonly appScrollTo = input.required<string>();
  /** Pixels to leave free above the target (for example, a sticky header). */
  readonly scrollOffset = input(0);

  scroll(event: Event): void {
    event.preventDefault(); // stop the browser's instant jump
    const window = this.document.defaultView;
    if (!window) return;

    if (this.appScrollTo() === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = this.document.getElementById(this.appScrollTo());
    if (!target) return;

    // position on the page = position on the screen + how far we already scrolled
    const top = target.getBoundingClientRect().top + window.scrollY - this.scrollOffset();
    window.scrollTo({ top, behavior: 'smooth' }); // vertical, animated
    target.focus({ preventScroll: true }); // keyboard users land on the target too
  }
}
