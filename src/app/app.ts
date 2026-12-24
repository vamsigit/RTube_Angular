import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { Header } from './components/header/header';
import { Sidebar } from './components/sidebar/sidebar';
import { Footer } from './components/footer/footer';

// =========================================================
// The ROOT component: the top of the component tree.
// It plays the role of React's App.jsx + Layout.jsx together:
//   Header, (Sidebar on Home), the current page, Footer.
//
// Notice what is NOT here: no videos state, no subscribed state, no
// handlers passed down. That moved into services (Dependency Injection).
// =========================================================
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar, Footer], // NESTING: the child components we use
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);

  // Router events are an RxJS Observable (a stream of values over time).
  // toSignal() turns the stream into a signal the template can read.
  // React equivalent: const { pathname } = useLocation();
  readonly isHome = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.split(/[?#]/)[0] === '/'),
    ),
    { initialValue: false },
  );
}
