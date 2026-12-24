import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IfLoggedIn } from './if-logged-in';
import { AuthService, DEMO_PASSWORD } from '../services/auth';

@Component({
  imports: [IfLoggedIn],
  template: `
    <p *appIfLoggedIn class="in">Welcome back</p>
    <p *appIfLoggedIn="false" class="out">Please log in</p>
  `,
})
class TestHost {}

describe('IfLoggedIn structural directive', () => {
  beforeEach(() => localStorage.clear());

  it('shows only the logged-out element at first', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.in')).toBeNull();
    expect(fixture.nativeElement.querySelector('.out')).not.toBeNull();
  });

  it('swaps the elements after login', async () => {
    const fixture = TestBed.createComponent(TestHost);
    TestBed.inject(AuthService).login('priya@college.edu', DEMO_PASSWORD);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.in')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.out')).toBeNull();
  });
});
