import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.classList.remove('dark');
  });

  it('adds body.dark and saves the choice when toggled', () => {
    const theme = TestBed.inject(ThemeService);
    theme.toggle();
    TestBed.tick(); // run pending effects now
    expect(document.body.classList).toContain('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('reads the saved theme on start', () => {
    localStorage.setItem('theme', 'dark');
    expect(TestBed.inject(ThemeService).dark()).toBe(true);
  });
});
