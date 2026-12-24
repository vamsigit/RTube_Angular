import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LikeButton } from './like-button';

// =========================================================
// UNIT TESTING, lesson 4: a COMPONENT.
// We create it, give it its inputs, click it like a user, and check the screen.
// =========================================================
describe('LikeButton', () => {
  let fixture: ComponentFixture<LikeButton>;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(LikeButton);
    fixture.componentRef.setInput('initialLikes', 9800); // like [initialLikes]="9800"
    await fixture.whenStable();
    button = fixture.nativeElement.querySelector('button');
  });

  it('shows the starting count in Indian format', () => {
    expect(button.textContent).toContain('9,800');
    expect(button.classList).not.toContain('active');
  });

  it('adds one like and turns active on click', async () => {
    button.click();
    await fixture.whenStable();
    expect(button.textContent).toContain('9,801');
    expect(button.classList).toContain('active');
  });

  it('a second click takes the like back', async () => {
    button.click();
    button.click();
    await fixture.whenStable();
    expect(button.textContent).toContain('9,800');
  });

  it('resets when a different video (new initialLikes) arrives', async () => {
    button.click();
    fixture.componentRef.setInput('initialLikes', 50);
    await fixture.whenStable();
    expect(button.textContent).toContain('50');
    expect(button.classList).not.toContain('active');
  });
});
