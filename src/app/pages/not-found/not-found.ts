import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

// Shown for any unknown address (path: '**') and for /watch/<unknown-id>.
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <main>
      <h2>404 - Not found</h2>
      <p>{{ message() }}</p>
      <p><a routerLink="/">&larr; Back to home</a></p>
    </main>
  `,
})
export class NotFound {
  readonly message = input('This page does not exist.');
}
