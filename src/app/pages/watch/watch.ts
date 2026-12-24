import { Component, computed, effect, inject, input } from '@angular/core';
import { SlicePipe } from '@angular/common';
import { DomSanitizer, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SITE_NAME } from '../../config';
import { DEFAULT_THUMB } from '../../data/videos';
import { Comment } from '../../data/models';
import { VideoService } from '../../services/video';
import { LikeButton } from '../../components/like-button/like-button';
import { ShareButton } from '../../components/share-button/share-button';
import { SubscribeButton } from '../../components/subscribe-button/subscribe-button';
import { Comments } from '../../components/comments/comments';
import { VideoCard } from '../../components/video-card/video-card';
import { ScrollTo } from '../../directives/scroll-to';
import { ReadTime } from '../../directives/read-time';
import { NotFound } from '../not-found/not-found';

// =========================================================
// OLD: ONE watch.html, hard-coded to "HTML in 10 Minutes".
// React: const { videoId } = useParams();
// Angular: withComponentInputBinding() (app.config.ts) puts the :videoId part
//   of the address straight into this INPUT. Open /watch/css-flexbox and
//   videoId() is "css-flexbox".
// =========================================================
@Component({
  selector: 'app-watch',
  imports: [
    RouterLink,
    SlicePipe,
    LikeButton,
    ShareButton,
    SubscribeButton,
    Comments,
    VideoCard,
    ScrollTo,
    ReadTime,
    NotFound,
  ],
  templateUrl: './watch.html',
})
export class Watch {
  private readonly videoService = inject(VideoService);
  private readonly title = inject(Title);
  private readonly sanitizer = inject(DomSanitizer);

  readonly videoId = input.required<string>();

  protected readonly video = computed(() => this.videoService.findById(this.videoId()));
  protected readonly defaultThumb = DEFAULT_THUMB;

  // "Up next" = every OTHER public video. The | slice:0:4 pipe in the
  // template keeps only the first 4.
  protected readonly upNext = computed(() =>
    this.videoService.publicVideos().filter((v) => v.id !== this.videoId()),
  );

  // Angular blocks <iframe [src]> with a normal string (it could be a bad site).
  // We tell it this ONE address is safe, because WE built it from youtubeId.
  protected readonly youtubeUrl = computed(() => {
    const id = this.video()?.youtubeId;
    return id ? this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${id}`) : null;
  });

  constructor() {
    // The tab title follows the video. React 19: <title>{video.title}</title>
    effect(() => {
      const v = this.video();
      this.title.setTitle(v ? `${v.title} | ${SITE_NAME}` : `Not found | ${SITE_NAME}`);
    });
  }

  addComment(comment: Comment): void {
    this.videoService.addComment(this.videoId(), comment);
  }
}
