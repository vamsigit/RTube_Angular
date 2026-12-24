import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SITE_NAME } from '../../config';
import { CATEGORIES } from '../../data/videos';
import { VideoService } from '../../services/video';
import { VideoCard } from '../../components/video-card/video-card';
import { CategoryFilter } from '../../components/category-filter/category-filter';

// =========================================================
// OLD: index.html had 6 video-card blocks typed by hand.
// React: {videos.map(video => <VideoCard key={video.id} video={video} />)}
// Angular: @for (video of videos(); track video.id) { <app-video-card [video]="video" /> }
// =========================================================
@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, VideoCard, CategoryFilter],
  templateUrl: './home.html',
})
export class Home {
  private readonly videoService = inject(VideoService);
  protected readonly siteName = SITE_NAME;
  protected readonly categories = CATEGORIES;
  protected readonly branches = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL'];

  // ---- "Personalise my feed" form (template-driven, two-way binding) ----
  // OLD: two prompt() pop-ups. React: five useState calls.
  protected name = '';
  protected branch = 'CSE';
  protected readonly showForm = signal(false);
  protected readonly savedName = signal('');
  protected readonly savedBranch = signal('');

  protected readonly greeting = computed(() =>
    this.savedName()
      ? `Hi ${this.savedName()}! Videos picked for ${this.savedBranch()} students`
      : 'Learn. Code. Get placed.',
  );

  // ---- Category filter (custom two-way binding with model()) ----
  protected readonly category = signal('All');
  protected readonly videos = computed(() => {
    const all = this.videoService.publicVideos();
    return this.category() === 'All' ? all : all.filter((v) => v.category === this.category());
  });

  save(): void {
    if (this.name.trim() === '') return;
    this.savedName.set(this.name.trim());
    this.savedBranch.set(this.branch);
    this.showForm.set(false);
  }
}
