import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { VideoCard } from './video-card';
import { initialVideos } from '../../data/videos';

describe('VideoCard', () => {
  // VideoCard uses routerLink, so the test app needs a router.
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  async function render(id: string, layout: 'grid' | 'table' | 'compact') {
    const fixture = TestBed.createComponent(VideoCard);
    fixture.componentRef.setInput('video', initialVideos.find((v) => v.id === id));
    fixture.componentRef.setInput('layout', layout);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('links to the video\'s OWN watch page', async () => {
    const el = await render('css-flexbox', 'grid');
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/watch/css-flexbox');
  });

  it('shows the NEW badge only for new videos', async () => {
    expect((await render('infosys-interview', 'grid')).querySelector('.badge-new')).not.toBeNull();
    expect((await render('js-basics', 'grid')).querySelector('.badge-new')).toBeNull();
  });

  it('compact layout has no card box', async () => {
    const el = await render('js-basics', 'compact');
    expect(el.querySelector('.video-card')).toBeNull();
    expect(el.textContent).toContain('JavaScript for Beginners');
  });
});
