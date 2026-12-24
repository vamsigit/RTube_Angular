import { Directive, input } from '@angular/core';

// A small attribute directive: shows a tooltip bubble on hover/focus.
// The bubble itself is pure CSS ([data-tooltip]::after in angular-additions.css);
// the directive only puts the text into an attribute.
//     <button appTooltip="Copy the link">Share</button>
@Directive({
  selector: '[appTooltip]',
  host: {
    '[attr.data-tooltip]': 'appTooltip() || null',
    '[attr.aria-label]': 'appTooltip() || null',
  },
})
export class Tooltip {
  readonly appTooltip = input('');
}
