import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { authGuard } from './auth-guard';
import { AuthService, DEMO_PASSWORD } from '../services/auth';

describe('authGuard', () => {
  // A guard uses inject(), so it must run "inside" Angular's DI.
  const executeGuard: CanActivateFn = (...params) => TestBed.runInInjectionContext(() => authGuard(...params));
  const state = { url: '/upload' } as RouterStateSnapshot;
  const route = {} as ActivatedRouteSnapshot;

  beforeEach(() => localStorage.clear());

  it('sends a logged-out user to /login?returnUrl=/upload', () => {
    const result = executeGuard(route, state) as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/login?returnUrl=%2Fupload');
  });

  it('lets a logged-in user through', () => {
    TestBed.inject(AuthService).login('anu@college.edu', DEMO_PASSWORD);
    expect(executeGuard(route, state)).toBe(true);
  });
});
