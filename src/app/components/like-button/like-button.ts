import { Component, input, linkedSignal } from '@angular/core';
import { DecimalPipe } from '@angular/common';

// =========================================================
// OLD (js/app.js): global variables + getElementById + classList.toggle,
//   two steps that could get out of sync.
// React: useState for likes and liked, and key={video.id} on the parent
//   to throw away the old button when the video changes.
// Angular: linkedSignal = a signal that RESETS itself when its source changes.
//   Open another video -> initialLikes changes -> likes and liked reset.
//   No key trick needed.
// =========================================================
@Component({
  selector: 'app-like-button',
  imports: [DecimalPipe],
  template: `
    <!-- CLASS BINDING: [class.active] adds/removes ONE class.
         React: className={liked ? "btn active" : "btn"} -->
    <button type="button" class="btn" [class.active]="liked()" (click)="toggle()">
      👍 {{ likes() | number }}
    </button>
  `,
})
export class LikeButton {
  readonly initialLikes = input.required<number>();

  protected readonly likes = linkedSignal(() => this.initialLikes());
  protected readonly liked = linkedSignal({ source: this.initialLikes, computation: () => false });

  toggle(): void {
    this.likes.update((n) => (this.liked() ? n - 1 : n + 1));
    this.liked.update((l) => !l);
  }
}
