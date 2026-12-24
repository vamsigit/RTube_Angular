import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Highlight } from './highlight';

@Component({
  imports: [Highlight],
  template: `
    <p appHighlight="yellow">custom colour</p>
    <p appHighlight>default colour</p>
  `,
})
class TestHost {}

describe('Highlight directive', () => {
  async function setup() {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const [custom, plain] = fixture.nativeElement.querySelectorAll('p') as NodeListOf<HTMLElement>;
    return { fixture, custom, plain };
  }

  it('has no background before the mouse arrives', async () => {
    const { custom } = await setup();
    expect(custom.style.backgroundColor).toBe('');
  });

  it('uses the given colour on mouseenter, and removes it on mouseleave', async () => {
    const { fixture, custom } = await setup();

    custom.dispatchEvent(new Event('mouseenter')); // pretend the mouse moved in
    await fixture.whenStable();
    expect(custom.style.backgroundColor).toBe('yellow');
    expect(custom.classList).toContain('highlighted');

    custom.dispatchEvent(new Event('mouseleave'));
    await fixture.whenStable();
    expect(custom.style.backgroundColor).toBe('');
  });

  it('falls back to a default colour', async () => {
    const { fixture, plain } = await setup();
    plain.dispatchEvent(new Event('mouseenter'));
    await fixture.whenStable();
    expect(plain.style.backgroundColor).not.toBe('');
  });
});
