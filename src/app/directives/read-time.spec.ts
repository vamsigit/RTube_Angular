import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ReadTime, countWords } from './read-time';

// =========================================================
// UNIT TESTING, lesson 3: a DIRECTIVE needs an element to sit on.
// We write a tiny TEST HOST component that uses the directive, exactly
// like a real page would, and check what appears on screen.
// =========================================================
@Component({
  imports: [ReadTime],
  template: `
    <div appReadTime #rt="readTime" [wordsPerMinute]="wpm()" (readTimeChange)="emitted = $event">
      {{ text() }}
    </div>
    <span class="result">{{ rt.minutes() }} min</span>
  `,
})
class TestHost {
  readonly text = signal(words(400));
  readonly wpm = signal(200);
  emitted = 0;
}

function words(n: number): string {
  return Array.from({ length: n }, () => 'word').join(' ');
}

describe('ReadTime directive', () => {
  it('countWords counts words separated by any spaces', () => {
    expect(countWords('  Hello   big\nworld ')).toBe(3);
    expect(countWords('')).toBe(0);
  });

  it('shows 2 min for 400 words at 200 words per minute', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.result').textContent).toContain('2 min');
    expect(fixture.componentInstance.emitted).toBe(2); // the output fired too
  });

  it('rounds UP: 401 words is 3 minutes', async () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.componentInstance.text.set(words(401));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.result').textContent).toContain('3 min');
  });

  it('recalculates when the reading speed changes', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    fixture.componentInstance.wpm.set(100);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.result').textContent).toContain('4 min');
  });

  it('never shows less than 1 minute', async () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.componentInstance.text.set('Hi');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.result').textContent).toContain('1 min');
  });
});
