import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Comments } from './comments';
import { Comment } from '../../data/models';

describe('Comments', () => {
  let fixture: ComponentFixture<Comments>;

  beforeEach(async () => {
    localStorage.clear();
    fixture = TestBed.createComponent(Comments);
    fixture.componentRef.setInput('comments', [{ user: 'Anu K', age: '1 day ago', text: 'First!' }]);
    await fixture.whenStable();
  });

  it('shows the count from the input, not a typed number', () => {
    expect(fixture.nativeElement.querySelector('h3').textContent).toContain('Comments (1)');
  });

  it('shows a friendly message when there are no comments', async () => {
    fixture.componentRef.setInput('comments', []);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('No comments yet');
  });

  it('emits the new comment through the (added) output', async () => {
    const emitted: Comment[] = [];
    fixture.componentInstance.added.subscribe((c) => emitted.push(c));

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'Great video';
    input.dispatchEvent(new Event('input')); // ngModel listens to "input" events
    await fixture.whenStable();

    fixture.nativeElement.querySelector('form').dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(emitted).toEqual([{ user: 'You', age: 'just now', text: 'Great video' }]);
  });

  it('disables the button while the box is empty', () => {
    expect(fixture.nativeElement.querySelector('button').disabled).toBe(true);
  });
});
