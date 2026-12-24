import { DOCUMENT, Service, effect, inject, signal } from '@angular/core';

// =========================================================
// OLD (HTML): document.body.classList.toggle("dark") - lost on every new page.
// React: ThemeProvider (Context) + useState + useEffect + localStorage.
// Angular: ONE service. No Provider wrapper is needed, because DI already
//   makes a single shared copy available to every component.
// =========================================================
@Service()
export class ThemeService {
  // inject(DOCUMENT) instead of the global `document`: Angular can swap it in
  // tests or on the server. Another small example of DI.
  private readonly document = inject(DOCUMENT);

  readonly dark = signal(localStorage.getItem('theme') === 'dark');

  constructor() {
    // effect() = "run this side job whenever a signal it reads changes".
    // React: useEffect(() => {...}, [dark]). Angular finds the dependency
    // (dark) by itself: there is no dependency array to forget.
    effect(() => {
      this.document.body.classList.toggle('dark', this.dark());
      localStorage.setItem('theme', this.dark() ? 'dark' : 'light');
    });
  }

  toggle(): void {
    this.dark.update((d) => !d);
  }
}
