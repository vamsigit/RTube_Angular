import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { InteractiveCard } from './interactive-card';
import { Highlight } from './highlight';
import { Tooltip } from './tooltip';

// Proves the Directive Composition API works: ONE attribute in the template,
// but THREE directives on the element.
@Component({
  imports: [InteractiveCard],
  template: `<div appInteractiveCard tooltip="Hello" highlightColor="pink">card</div>`,
})
class TestHost {}

describe('InteractiveCard (hostDirectives)', () => {
  it('brings Highlight and Tooltip along with it', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const card: HTMLElement = fixture.nativeElement.querySelector('div');
    const debugEl = fixture.debugElement.children[0];

    // all three directive instances exist on the same element
    expect(debugEl.injector.get(InteractiveCard)).toBeTruthy();
    expect(debugEl.injector.get(Highlight)).toBeTruthy();
    expect(debugEl.injector.get(Tooltip)).toBeTruthy();

    // the renamed inputs reached the inner directives
    expect(card.getAttribute('data-tooltip')).toBe('Hello');
    card.dispatchEvent(new Event('mouseenter'));
    await fixture.whenStable();
    expect(card.style.backgroundColor).toBe('pink');

    // and its own host bindings
    expect(card.classList).toContain('interactive-card');
    expect(card.getAttribute('tabindex')).toBe('0');
  });
});
