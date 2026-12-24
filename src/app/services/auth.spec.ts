import { TestBed } from '@angular/core/testing';
import { AuthService, DEMO_PASSWORD } from './auth';

describe('AuthService', () => {
  beforeEach(() => localStorage.clear());

  it('starts logged out', () => {
    expect(TestBed.inject(AuthService).isLoggedIn()).toBe(false);
  });

  it('logs in with the demo password and takes the name from the email', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth.login('priya.ece@college.edu', DEMO_PASSWORD)).toBe(true);
    expect(auth.isLoggedIn()).toBe(true);
    expect(auth.user()?.name).toBe('priya.ece');
  });

  it('refuses a wrong password', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth.login('priya@college.edu', 'guess')).toBe(false);
    expect(auth.isLoggedIn()).toBe(false);
  });

  it('remembers the user in localStorage and forgets on logout', () => {
    const auth = TestBed.inject(AuthService);
    auth.login('ravi@college.edu', DEMO_PASSWORD);
    expect(localStorage.getItem('rtube-user')).toContain('ravi');
    auth.logout();
    expect(localStorage.getItem('rtube-user')).toBeNull();
    expect(auth.user()).toBeNull();
  });
});
