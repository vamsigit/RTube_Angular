import { Directive, input, signal } from '@angular/core';

// =========================================================
// TOPIC: Using ATTRIBUTE directives to handle the appearance of elements.
//
// An attribute directive looks like an HTML attribute and changes how its
// element LOOKS or BEHAVES:
//     <tr appHighlight="#fff3c4"> ... </tr>
//     <div appHighlight> ... </div>           (uses the default colour)
//
// The `host` object binds to the host element WITHOUT touching the DOM by hand:
//   '(mouseenter)'             -> event binding on the host
//   '[style.backgroundColor]' -> style binding on the host
//   '[class.highlighted]'      -> class binding on the host
//
// Plain JS would need: el.addEventListener("mouseenter", () => el.style.background = ...)
// React has no directives: you would write a custom hook AND remember to spread
// its props onto every element.
// =========================================================
@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'active.set(true)',
    '(mouseleave)': 'active.set(false)',
    '(focusin)': 'active.set(true)',
    '(focusout)': 'active.set(false)',
    '[style.backgroundColor]': "active() ? (appHighlight() || 'rgba(15, 157, 138, 0.12)') : null",
    '[style.transition]': "'background-color 0.2s'",
    '[class.highlighted]': 'active()',
  },
})
export class Highlight {
  /** The colour to use. The input has the SAME name as the selector, so
   *  <tr appHighlight="pink"> sets both the directive and its colour. */
  readonly appHighlight = input('');
  readonly active = signal(false);
}
