import { Component, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SITE_NAME } from '../../config';
import { AuthService } from '../../services/auth';
import { ThemeButton } from '../theme-button/theme-button';
import { IfLoggedIn } from '../../directives/if-logged-in';

// =========================================================
// OLD: this <header> was copy-pasted into 5 HTML files.
// React: Header.jsx written once, Layout shows it on every page.
// Angular: header.ts (logic) + header.html (template), written once,
//   used as <app-header /> in app.html.
//
// Created with:  ng generate component components/header
// =========================================================
@Component({
  selector: 'app-header', // the custom HTML tag for this component
  imports: [RouterLink, RouterLinkActive, TitleCasePipe, ThemeButton, IfLoggedIn],
  templateUrl: './header.html',
})
export class Header {
  protected readonly siteName = SITE_NAME;
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  // The menu is DATA. Adding a page = adding one object here.
  protected readonly navLinks = [
    { path: '/', label: 'Home' },
    { path: '/', fragment: 'trending', label: 'Trending' },
    { path: '/table-videos', label: 'Table Videos' },
    { path: '/channel', label: 'Channel' },
    { path: '/articles', label: 'Articles' },
    { path: '/upload', label: 'Upload' },
    { path: '/studio', label: 'Studio' },
  ];

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/');
  }
}
