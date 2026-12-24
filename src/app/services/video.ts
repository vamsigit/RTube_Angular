import { Service, computed, signal } from '@angular/core';
import { initialVideos } from '../data/videos';
import { Comment, Video } from '../data/models';

// =========================================================
// A SERVICE = a class that holds data and logic that many components share.
//
// React: the videos array and `subscribed` lived in App.jsx and were passed
//   DOWN to every page as props (videos={...} onUpload={...}). This is called
//   "lifting state up" and, in big apps, "prop drilling".
//
// Angular: the state lives HERE. Any component that needs it simply asks:
//     private videoService = inject(VideoService);
//   This is DEPENDENCY INJECTION (DI): the component does not create the
//   service with `new`; Angular creates ONE copy and hands it to everyone.
//
// @Service() (new in Angular 22) = "create one shared copy for the whole app".
// Older code writes the same thing as:
//     @Injectable({ providedIn: 'root' })
// You will see BOTH in real projects and job interviews.
// =========================================================
@Service()
export class VideoService {
  // signal() = a value that Angular WATCHES. Like useState in React.
  // Read it by calling it:  this.videos()     Change it with .set() or .update()
  private readonly _videos = signal<Video[]>(initialVideos);
  readonly videos = this._videos.asReadonly(); // components can read, not write

  // computed() = a value CALCULATED from other signals (like a derived
  // variable in React). It updates by itself when _videos changes.
  readonly publicVideos = computed(() => this._videos().filter((v) => v.visibility !== 'private'));

  readonly subscribed = signal(false);

  findById(id: string): Video | undefined {
    return this._videos().find((v) => v.id === id);
  }

  addVideo(video: Video): void {
    // Same rule as React: never .push() into state. Make a NEW array.
    this._videos.update((list) => [video, ...list]);
  }

  addComment(videoId: string, comment: Comment): void {
    this._videos.update((list) =>
      list.map((v) => (v.id === videoId ? { ...v, comments: [comment, ...v.comments] } : v)),
    );
  }

  toggleSubscribe(): void {
    this.subscribed.update((s) => !s);
  }
}
