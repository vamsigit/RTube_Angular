import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { AuthService } from '../services/auth';

// =========================================================
// A STRUCTURAL directive: it ADDS or REMOVES elements (the * means
// "this element is a template; the directive decides if it is drawn").
//
//     <a *appIfLoggedIn routerLink="/upload">Upload</a>         shown when logged in
//     <a *appIfLoggedIn="false" routerLink="/login">Login</a>   shown when logged OUT
//
// It works like @if, but the condition (am I logged in?) is built in, so no
// page has to inject AuthService just to hide a link.
// =========================================================
@Directive({
  selector: '[appIfLoggedIn]',
})
export class IfLoggedIn {
  private readonly auth = inject(AuthService);
  private readonly template = inject(TemplateRef); // the element, not yet drawn
  private readonly container = inject(ViewContainerRef); // the place to draw it

  /** true (default) = show when logged in. false = show when logged out. */
  readonly appIfLoggedIn = input<boolean | ''>(true);

  private shown = false;

  constructor() {
    effect(() => {
      const wantLoggedIn = this.appIfLoggedIn() !== false;
      const show = this.auth.isLoggedIn() === wantLoggedIn;
      if (show && !this.shown) {
        this.container.createEmbeddedView(this.template);
      } else if (!show && this.shown) {
        this.container.clear();
      }
      this.shown = show;
    });
  }
}
