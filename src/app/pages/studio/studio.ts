import { Component, computed, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VideoService } from '../../services/video';
import { AuthService } from '../../services/auth';
import { ViewsPipe } from '../../pipes/views-pipe';
import { CompactNumberPipe } from '../../pipes/compact-number-pipe';
import { Highlight } from '../../directives/highlight';

// OLD: analytics.html never existed. Every number here is CALCULATED from
// the same videos signal, and formatted by pipes (views, number, compactNumber).
// Only logged-in users get here (canActivate: [authGuard] in app.routes.ts).
@Component({
  selector: 'app-studio',
  imports: [RouterLink, DecimalPipe, ViewsPipe, CompactNumberPipe, Highlight],
  templateUrl: './studio.html',
})
export class Studio {
  protected readonly user = inject(AuthService).user;
  protected readonly videos = inject(VideoService).videos; // ALL videos, private too
  private readonly viewsPipe = new ViewsPipe(); // a pipe is a plain class: usable in TS too

  protected readonly totalViews = computed(() =>
    this.videos().reduce((sum, v) => sum + this.viewsPipe.transform(v.views), 0),
  );
  protected readonly totalLikes = computed(() => this.videos().reduce((sum, v) => sum + v.likes, 0));
  protected readonly totalComments = computed(() => this.videos().reduce((sum, v) => sum + v.comments.length, 0));
  protected readonly maxLikes = computed(() => Math.max(1, ...this.videos().map((v) => v.likes)));
}
