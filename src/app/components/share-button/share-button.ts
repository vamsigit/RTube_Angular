import { Component, signal } from '@angular/core';
import { Tooltip } from '../../directives/tooltip';

// OLD: alert("Link copied...") - fake, and always the same video.
// Copies the CURRENT address for real and shows "Copied!" for 2 seconds.
@Component({
  selector: 'app-share-button',
  imports: [Tooltip],
  template: `
    <button type="button" class="btn" appTooltip="Copy this page's link" (click)="share()">
      {{ copied() ? '✓ Copied!' : '↗ Share' }}
    </button>
  `,
})
export class ShareButton {
  protected readonly copied = signal(false);

  async share(): Promise<void> {
    try {
      await navigator.clipboard.writeText(window.location.href);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.prompt('Copy this link:', window.location.href);
    }
  }
}
