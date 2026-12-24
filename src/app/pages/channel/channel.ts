import { Component, computed, inject } from '@angular/core';
import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { channel } from '../../data/channel';
import { VideoService } from '../../services/video';
import { SubscribeButton } from '../../components/subscribe-button/subscribe-button';
import { CompactNumberPipe } from '../../pipes/compact-number-pipe';

// OLD: "250K subscribers · 6 videos" typed by hand.
// Both numbers are CALCULATED (computed signals), and PIPES format them.
@Component({
  selector: 'app-channel',
  imports: [RouterLink, DatePipe, DecimalPipe, UpperCasePipe, SubscribeButton, CompactNumberPipe],
  templateUrl: './channel.html',
})
export class Channel {
  private readonly videoService = inject(VideoService);
  protected readonly channel = channel;

  protected readonly subscriberCount = computed(
    () => channel.subscribers + (this.videoService.subscribed() ? 1 : 0),
  );
  protected readonly channelVideos = computed(() =>
    this.videoService.publicVideos().filter((v) => v.channel === channel.name),
  );
}
