import { Directive } from '@angular/core';
import { Highlight } from './highlight';
import { Tooltip } from './tooltip';

// =========================================================
// TOPIC: Applying MULTIPLE directives to the same element using the
//        DIRECTIVE COMPOSITION API (hostDirectives).
//
// Without it, every video card would need three attributes:
//     <app-video-card appHighlight appTooltip="..." appInteractiveCard>
// and every developer would have to remember all three.
//
// With hostDirectives, ONE directive brings the others along:
//     <app-video-card appInteractiveCard [tooltip]="video.title">
//
// `inputs` re-exposes the inner directives' inputs, optionally renamed:
//     'appTooltip: tooltip'  ->  the card writes [tooltip]="..."
// =========================================================
@Directive({
  selector: '[appInteractiveCard]',
  hostDirectives: [
    { directive: Highlight, inputs: ['appHighlight: highlightColor'] },
    { directive: Tooltip, inputs: ['appTooltip: tooltip'] },
  ],
  host: {
    class: 'interactive-card', // a static class
    tabindex: '0', // reachable with the keyboard (Tab key)
  },
})
export class InteractiveCard {}
