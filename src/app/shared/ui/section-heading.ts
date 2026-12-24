import { Component, Input } from '@angular/core';

// =========================================================
// The "OLD STYLE" Angular component (Angular 2 to 18).
// standalone: false  ->  this component does NOT list its own imports.
// It can only be used after it is DECLARED in an NgModule (ui-module.ts).
//
// It also uses the older @Input() decorator instead of input().
// You will meet this style in most company projects started before 2024,
// so learn to READ it. Write new code in the standalone style.
// =========================================================
@Component({
  selector: 'app-section-heading',
  standalone: false,
  template: `
    <h2 class="section-heading">
      {{ title }}
      @if (count !== undefined) {
        <small>({{ count }})</small>
      }
    </h2>
  `,
})
export class SectionHeading {
  @Input({ required: true }) title = '';
  @Input() count?: number;
}
