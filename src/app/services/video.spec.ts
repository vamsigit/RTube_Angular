import { TestBed } from '@angular/core/testing';
import { VideoService } from './video';
import { Video } from '../data/models';

// =========================================================
// UNIT TESTING, lesson 2: a SERVICE.
// TestBed is Angular's "test app". TestBed.inject(VideoService) asks the
// Dependency Injection system for the service, exactly like a component does.
// Every test gets a FRESH TestBed, so tests cannot affect each other.
// =========================================================
describe('VideoService', () => {
  let service: VideoService;

  beforeEach(() => {
    service = TestBed.inject(VideoService);
  });

  const newVideo = (overrides: Partial<Video> = {}): Video => ({
    id: 'angular-basics',
    title: 'Angular Basics',
    channel: 'CodeCampus',
    views: '0',
    age: 'just now',
    duration: '20:00',
    likes: 0,
    category: 'Web Development',
    description: '',
    chapters: [],
    tags: [],
    comments: [],
    ...overrides,
  });

  it('starts with the 6 class videos', () => {
    expect(service.videos().length).toBe(6);
  });

  it('adds a new video at the top', () => {
    service.addVideo(newVideo());
    expect(service.videos()[0].id).toBe('angular-basics');
    expect(service.videos().length).toBe(7);
  });

  it('hides private videos from publicVideos (computed)', () => {
    service.addVideo(newVideo({ visibility: 'private' }));
    expect(service.videos().length).toBe(7);
    expect(service.publicVideos().length).toBe(6);
  });

  it('adds a comment to the right video only', () => {
    service.addComment('js-basics', { user: 'You', age: 'just now', text: 'Nice!' });
    expect(service.findById('js-basics')?.comments[0].text).toBe('Nice!');
    expect(service.findById('git-github')?.comments.length).toBe(0);
  });

  it('toggles the subscription', () => {
    expect(service.subscribed()).toBe(false);
    service.toggleSubscribe();
    expect(service.subscribed()).toBe(true);
  });
});
