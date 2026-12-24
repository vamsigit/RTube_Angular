import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ScrollTo } from './scroll-to';

@Component({
  imports: [ScrollTo],
  template: `
    <a appScrollTo="target" [scrollOffset]="50">go down</a>
    <a appScrollTo="top">go up</a>
    <div id="target">here</div>
  `,
})
class TestHost {}

describe('ScrollTo directive', () => {
  // vi.spyOn replaces window.scrollTo with a fake that remembers its calls.
  // (A test browser cannot really scroll.)
  let scrollSpy: ReturnType<typeof vi.spyOn>;
  beforeEach(() => {
    scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });
  afterEach(() => scrollSpy.mockRestore());

  it('scrolls smoothly to the target minus the offset', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const target: HTMLElement = fixture.nativeElement.querySelector('#target');
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({ top: 500 } as DOMRect);

    fixture.nativeElement.querySelector('a').click();

    expect(scrollSpy).toHaveBeenCalledWith({ top: 500 + window.scrollY - 50, behavior: 'smooth' });
  });

  it('"top" scrolls to the very top', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    fixture.nativeElement.querySelectorAll('a')[1].click();
    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('keeps a real href for accessibility', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('a').getAttribute('href')).toBe('#target');
  });
});
