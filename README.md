# RTube (Angular version)

The **same RTube app** the class built in plain HTML/CSS/JS (`ISTS_RTube`) and in React (`../RTube_React`),
rebuilt with **Angular 22**: standalone components, signals, built-in control flow, zoneless, Vitest.

📘 **React vs Angular:** [docs/react-vs-angular.md](docs/react-vs-angular.md) compares both versions of RTube, feature by feature.

📗 **Topic guide:** [docs/angular-topics-guide.md](docs/angular-topics-guide.md) covers every syllabus topic with the real RTube code, demos, exercises, a 12-session class plan and interview questions.

📙 **Student notes:** [docs/student-notes.md](docs/student-notes.md) explains the app in simple, everyday language.

## Run it

```bash
npm install
npm start          # http://localhost:4200
npm test           # 56 unit tests (Vitest)
npm run build      # production build in dist/rtube-angular
```

Login for Upload and Studio: **any email** + password **`rtube123`** (a pretend login, see `services/auth.ts`).

## Pages

| Address | Component | Was (React) | Login? |
|---|---|---|---|
| `/` | `pages/home` | `HomePage.jsx` | |
| `/table-videos` | `pages/table` | `TablePage.jsx` | |
| `/watch/:videoId` | `pages/watch` | `WatchPage.jsx` | |
| `/channel` | `pages/channel` | `ChannelPage.jsx` | |
| `/articles` | `pages/articles` | **new** (read-time + scroll-to directives) | |
| `/upload` | `pages/upload` | `UploadPage.jsx` (now a reactive form) | ✔ |
| `/studio` | `pages/studio` | `StudioPage.jsx` | ✔ |
| `/login` | `pages/login` | **new** | |
| anything else | `pages/not-found` | `NotFoundPage.jsx` | |

## Where each syllabus topic lives

| Topic | Files |
|---|---|
| Creating components using CLI / setting up templates | every folder was made with `ng generate`; `styles.css` reused unchanged |
| Basics of components, nesting | `components/*`, `app.html`, `pages/watch` |
| Data binding: property, event, two-way, style | `header.html`, `home.html`, `upload.html`, `studio.html`, `like-button.ts` |
| Built-in control flow | `@if` / `@for` / `@switch` / `@defer` in `home.html`, `video-card.html`, `watch.html` |
| Dependency Injection | `services/*`, `app.config.ts` (`LOCALE_ID`) |
| Pipes | `pipes/*`, `channel.html`, `studio.html`, `footer.html` |
| Forms (template-driven) | `components/comments`, `pages/home` |
| Reactive forms | `pages/upload`, `pages/login`, `validators/` |
| Authentication | `services/auth.ts`, `guards/auth-guard.ts`, `pages/login`, `directives/if-logged-in.ts` |
| Directives (attribute, structural) | `directives/*` |
| Attribute directive for appearance | `directives/highlight.ts`, `directives/tooltip.ts` |
| Read-time directive | `directives/read-time.ts` → `pages/articles` |
| Vertical scroll directive | `directives/scroll-to.ts` → watch, footer, articles |
| Directive Composition API | `directives/interactive-card.ts` → `video-card.html` |
| Angular Modules | `shared/ui/ui-module.ts`, `shared/ui/section-heading.ts` → `pages/articles` |
| Animations | `animate.enter` / `animate.leave` + `angular-additions.css`, `withViewTransitions()` |
| Unit testing | every `*.spec.ts` (17 files, 56 tests) |

## Where things live

```
src/
  main.ts                    starts Angular
  index.html                 <app-root>
  styles.css                 the original RTube stylesheet (unchanged from React)
  angular-additions.css      form styles + animations, tooltip, articles
  app/
    app.ts / app.html        layout: header, sidebar (home only), <router-outlet>, footer
    app.routes.ts            routes, guards, lazy loading, titles
    app.config.ts            providers: router features, en-IN locale
    config.ts                SITE_NAME
    data/                    models (interfaces), videos, channel, articles
    services/                VideoService, ThemeService, AuthService
    guards/                  authGuard
    components/              header, sidebar, footer, video-card, like/share/subscribe/theme buttons,
                             comments, category-filter
    pages/                   home, table, watch, channel, articles, upload, studio, login, not-found
    directives/              highlight, tooltip, read-time, scroll-to, interactive-card, if-logged-in
    pipes/                   views, compactNumber
    validators/              custom reactive-form validators
    shared/ui/               UiModule (NgModule) + an old-style component
public/images, public/videos  same assets as the other versions
```
