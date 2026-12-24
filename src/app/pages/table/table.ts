import { Component, computed, inject } from '@angular/core';
import { VideoService } from '../../services/video';
import { VideoCard } from '../../components/video-card/video-card';
import { Video } from '../../data/models';

// Split [a,b,c,d,e,f,g] into rows of 3: [[a,b,c],[d,e,f],[g]]
function chunk(list: Video[], size: number): Video[][] {
  const rows: Video[][] = [];
  for (let i = 0; i < list.length; i += size) {
    rows.push(list.slice(i, i + size));
  }
  return rows;
}

// OLD: table-videos.html - 6 cards typed by hand, 3 per <tr>.
// Rows are CALCULATED. Add a video -> a new row appears when needed.
@Component({
  selector: 'app-table',
  imports: [VideoCard],
  templateUrl: './table.html',
})
export class Table {
  protected readonly videos = inject(VideoService).publicVideos;
  protected readonly rows = computed(() => chunk(this.videos(), 3));
}
