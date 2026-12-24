import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { articles } from '../../data/articles';
import { UiModule } from '../../shared/ui/ui-module';

// =========================================================
// NEW page: written notes for the videos.
// Shows three topics at once:
//   - the ReadTime directive (calculates "3 min read" from the real text)
//   - the ScrollTo directive (table of contents scrolls smoothly down)
//   - an NgModule: ONE import (UiModule) brings all shared directives/pipes
// =========================================================
@Component({
  selector: 'app-articles',
  imports: [RouterLink, UiModule],
  templateUrl: './articles.html',
})
export class Articles {
  protected readonly articles = articles;
  protected readonly wordsPerMinute = signal(200);

  // Filled by each article's (readTimeChange) output.
  protected readonly totalMinutes = signal<Record<string, number>>({});

  onReadTime(id: string, minutes: number): void {
    this.totalMinutes.update((all) => ({ ...all, [id]: minutes }));
  }

  protected sum(record: Record<string, number>): number {
    return Object.values(record).reduce((a, b) => a + b, 0);
  }
}
