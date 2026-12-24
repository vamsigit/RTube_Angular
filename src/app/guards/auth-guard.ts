import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

// =========================================================
// A ROUTE GUARD runs BEFORE a page opens and answers: "may this user go here?"
//   return true      -> open the page
//   return a UrlTree -> go somewhere else instead (the login page)
//
// app.routes.ts:  { path: 'upload', component: Upload, canActivate: [authGuard] }
//
// React has no built-in guard: you write an if (!user) return <Navigate/>
// inside each page or a wrapper component.
// =========================================================
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) {
    return true;
  }
  // Remember where the user wanted to go, so login can send them back there.
  return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
