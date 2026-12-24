import { Component, inject } from '@angular/core';
import { VideoService } from '../../services/video';

// =========================================================
// React: <SubscribeButton subscribed={subscribed} onToggle={onToggleSubscribe} />
//   App.jsx owned the state and passed it through every page ("prop drilling").
// Angular: the button injects VideoService itself. The Channel page and the
//   Watch page use the SAME service object, so both show the same value,
//   and no parent has to pass anything.
// =========================================================
@Component({
  selector: 'app-subscribe-button',
  template: `
    <button
      type="button"
      class="subscribe-btn"
      [class.subscribed]="videoService.subscribed()"
      (click)="handleClick()"
    >
      {{ videoService.subscribed() ? 'Subscribed ✓' : 'Subscribe' }}
    </button>
  `,
})
export class SubscribeButton {
  protected readonly videoService = inject(VideoService);

  handleClick(): void {
    if (this.videoService.subscribed() && !window.confirm('Unsubscribe from CodeCampus?')) {
      return; // user pressed Cancel
    }
    this.videoService.toggleSubscribe();
  }
}
