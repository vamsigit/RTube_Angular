import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Video } from '../../data/models';
import { DEFAULT_THUMB } from '../../data/videos';
import { InteractiveCard } from '../../directives/interactive-card';

// =========================================================
// OLD: the same card was typed 15 times, in THREE different designs.
// React: ONE component, data comes in through props:
//          function VideoCard({ video, layout = "grid" })
// Angular: data comes in through INPUTS:
//          video  = input.required<Video>()      <- must be given
//          layout = input<'grid'|'table'|'compact'>('grid')   <- has a default
//   The parent writes:  <app-video-card [video]="v" layout="table" />
// =========================================================
@Component({
  selector: 'app-video-card',
  imports: [RouterLink, InteractiveCard],
  templateUrl: './video-card.html',
})
export class VideoCard {
  readonly video = input.required<Video>();
  readonly layout = input<'grid' | 'table' | 'compact'>('grid');

  // computed(): recalculated only when the video input changes.
  protected readonly watchUrl = computed(() => ['/watch', this.video().id]);
  protected readonly thumb = computed(() => this.video().thumb || DEFAULT_THUMB);
}
