# React vs Angular, explained with our RTube app

> Students have now built **the same RTube app three times**:
>
> | | Folder | Built with |
> |---|---|---|
> | 1 | `ISTS_RTube` | plain HTML + CSS + JS |
> | 2 | `RTube_React` | React 19 + React Router + Vite |
> | 3 | `RTube_Angular` | Angular 22 (signals, standalone components, Vitest) |
>
> All three use **the same `style.css`**, so they look the same on the projector.
> Only the code behind them is different. That makes RTube a fair, side-by-side comparison.

---

## 1. The one-line answer

- **React is a library.** It draws the UI from state. For everything else (routing, forms, HTTP, tests)
  you choose and add other packages yourself.
- **Angular is a framework.** Routing, forms, HTTP, animations, testing, dependency injection and a CLI come
  **in the box**, with one official way to do each.

> **Analogy for class:** React is buying a good engine and choosing the body, wheels and seats yourself.
> Angular is buying the complete car from one company: less choice, but every part is designed to fit.

---

## 2. Run them side by side

| | React (`RTube_React`) | Angular (`RTube_Angular`) |
|---|---|---|
| Create a project | `npm create vite@latest` | `ng new rtube-angular` |
| Run | `npm run dev` → http://localhost:5173 | `npm start` → http://localhost:4200 |
| Build | `npm run build` → `dist/` | `npm run build` → `dist/rtube-angular/` |
| Test | (not set up; you add Vitest/Jest yourself) | `npm test` → **56 tests already passing** |
| Make a component | create the file by hand | `ng generate component components/header` |
| Language | JavaScript (`.jsx`) | **TypeScript** (`.ts`) + HTML templates (`.html`) |

---

## 3. Folder structure: one file vs three files per component

```
RTube_React/src                          RTube_Angular/src/app
─────────────────────────────            ─────────────────────────────────────────────
main.jsx                                 ../main.ts            bootstrapApplication(App, appConfig)
App.jsx        (routes + ALL state)      app.ts / app.html     header, sidebar, <router-outlet>, footer
                                         app.routes.ts         the routes (separate file)
                                         app.config.ts         providers: router, locale...
config.js                                config.ts
data/videos.js                           data/videos.ts        + data/models.ts (TypeScript interfaces)
context/ThemeProvider.jsx                services/theme.ts     ← Context becomes a SERVICE
(state in App.jsx)                       services/video.ts     ← lifted state becomes a SERVICE
                                         services/auth.ts      ← NEW: login
                                         guards/auth-guard.ts  ← NEW: protects Upload + Studio
components/Header.jsx                    components/header/header.ts + header.html
components/VideoCard.jsx                 components/video-card/video-card.ts + video-card.html
components/LikeButton.jsx                components/like-button/like-button.ts   (inline template)
...                                      directives/           ← NEW: React has no directives
                                         pipes/                ← NEW: React has no pipes
                                         shared/ui/ui-module.ts← NgModule example
pages/HomePage.jsx                       pages/home/home.ts + home.html
pages/WatchPage.jsx                      pages/watch/watch.ts + watch.html
...                                      pages/articles/, pages/login/  ← NEW pages
styles/style.css                         ../styles.css          ← SAME file
styles/react-additions.css               ../angular-additions.css
```

**Key difference:** a React component is **one function** that returns JSX (logic and markup mixed).
An Angular component is a **class** (logic, `.ts`) plus a **template** (markup, `.html`) plus optional
**styles** (`.css`). Small components may use an inline `template:` instead (see `like-button.ts`).

---

## 4. The same feature, both ways

### 4.1 A component and its "props"

**React** `VideoCard.jsx`
```jsx
export default function VideoCard({ video, layout = "grid" }) {
  return <h3><Link to={`/watch/${video.id}`}>{video.title}</Link></h3>;
}
// parent:
<VideoCard key={video.id} video={video} layout="grid" />
```

**Angular** `video-card.ts` + `video-card.html`
```ts
@Component({ selector: 'app-video-card', imports: [RouterLink], templateUrl: './video-card.html' })
export class VideoCard {
  readonly video = input.required<Video>();                       // a required "prop"
  readonly layout = input<'grid' | 'table' | 'compact'>('grid');   // with a default
}
```
```html
<h3><a [routerLink]="['/watch', video().id]">{{ video().title }}</a></h3>
<!-- parent: -->
<app-video-card [video]="video" layout="grid" />
```

| | React | Angular |
|---|---|---|
| Name of the idea | props | **inputs** |
| Read it | `video.title` | `video().title` (an input is a signal, so you call it) |
| Required? | not checked (plain JS) | `input.required` → compile **error** if the parent forgets it |
| Wrong type? | runs, then crashes | red error in the editor (`layout="grd"` is refused) |
| Use it | `<VideoCard />` | `<app-video-card />` (the `selector`) |

### 4.2 Showing values: JSX `{ }` vs template syntax

| What | React (JSX) | Angular (template) |
|---|---|---|
| Print text | `{video.title}` | `{{ video().title }}` (interpolation) |
| Set a property | `src={thumb}` | `[src]="thumb()"` (property binding) |
| Listen to an event | `onClick={toggle}` | `(click)="toggle()"` (event binding) |
| Two-way (input box) | `value={text} onChange={e => setText(e.target.value)}` | `[(ngModel)]="text"` |
| One CSS class | `className={liked ? "btn active" : "btn"}` | `class="btn" [class.active]="liked()"` |
| One style | `style={{ color: "red" }}` | `[style.color]="'red'"`, `[style.width.%]="pct"` |
| `class` attribute | `className` | `class` (it is real HTML) |
| `for` attribute | `htmlFor` | `for` |
| Comment | `{/* ... */}` | `<!-- ... -->` |

**Teaching point:** Angular templates are **real HTML with extra syntax**. Students who know HTML
can read them right away. JSX is **JavaScript that looks like HTML**, so it has its own rules (`className`, `htmlFor`, camelCase).

### 4.3 Conditions and lists (control flow)

**React**
```jsx
{video.isNew && <span className="badge-new">NEW</span>}
{comments.length === 0 ? <p>No comments yet</p> : <ul>...</ul>}
{videos.map(video => <VideoCard key={video.id} video={video} />)}
```

**Angular** (built-in control flow)
```html
@if (video().isNew) { <span class="badge-new">NEW</span> }

@if (count() === 0) { <p>No comments yet</p> } @else { <ul>...</ul> }

@for (video of videos(); track video.id) {
  <app-video-card [video]="video" />
} @empty {
  <p>No videos in this category.</p>
}

@switch (layout()) { @case ('compact') { ... } @default { ... } }
```

| React | Angular |
|---|---|
| `&&`, ternary `? :` | `@if` / `@else if` / `@else` |
| `.map()` + `key` | `@for` + `track` (and `$index`, `$first`, `$last`...) |
| (nothing built in) | `@empty`: shown when the list is empty |
| `if (...) return ...` | `@switch` / `@case` |
| `React.lazy` + `Suspense` | `@defer (on viewport)`: comments load when you scroll to them |

### 4.4 State: `useState` vs `signal`

**React** `LikeButton.jsx`
```jsx
const [likes, setLikes] = useState(initialLikes);
const [liked, setLiked] = useState(false);
function toggle() { setLikes(liked ? likes - 1 : likes + 1); setLiked(!liked); }
```

**Angular** `like-button.ts`
```ts
likes = linkedSignal(() => this.initialLikes());
liked = linkedSignal({ source: this.initialLikes, computation: () => false });
toggle() { this.likes.update(n => this.liked() ? n - 1 : n + 1); this.liked.update(l => !l); }
```

| React hook | Angular signal API | In RTube |
|---|---|---|
| `useState` | `signal()` → read `x()`, write `x.set()` / `x.update()` | `showForm`, `copied` |
| derived variable / `useMemo` | `computed()` | `publicVideos`, `greeting`, `rows` |
| `useEffect(fn, [deps])` | `effect(fn)`: **no dependency array**; Angular tracks what you read | theme → `body.dark` |
| `key={video.id}` to reset a child | `linkedSignal()`: resets itself when the source changes | `LikeButton` |
| `useRef` to a DOM node | `inject(ElementRef)` / `viewChild()` | `ReadTime` directive |

**The big change:** in React, when state changes **the whole component function runs again** and React
compares the old and new output. In Angular, a signal knows **exactly which parts of the template read it**,
and only those update. Our app is **zoneless** (Angular 21+ default), so it is driven only by signals.

### 4.5 Shared state: lifting state up vs Dependency Injection

This is **the biggest design difference** in RTube.

**React** `App.jsx`: state lives at the top and is passed down through every page:
```jsx
const [videos, setVideos] = useState(initialVideos);
const [subscribed, setSubscribed] = useState(false);
<Route path="/watch/:videoId" element={
  <WatchPage videos={videos} subscribed={subscribed}
             onToggleSubscribe={toggleSubscribe} onAddComment={addComment} />} />
// WatchPage passes subscribed + onToggleSubscribe down AGAIN to SubscribeButton.
```

**Angular** `services/video.ts`: state lives in a service. Anyone who needs it asks for it:
```ts
@Service()                      // one shared copy for the whole app
export class VideoService {
  readonly videos = signal(initialVideos);
  readonly subscribed = signal(false);
  toggleSubscribe() { this.subscribed.update(s => !s); }
}
// subscribe-button.ts, no props at all:
protected readonly videoService = inject(VideoService);
```

| | React | Angular |
|---|---|---|
| Where shared state lives | the closest common parent (`App.jsx`) | a **service** |
| How a component gets it | props passed down level by level | `inject(VideoService)` |
| A deep child needs it | pass it through every level ("prop drilling") or use Context | just inject it |
| Dark mode | `ThemeContext` + `ThemeProvider` wrapper + `useTheme()` hook | `ThemeService`, no wrapper |
| `App` routes | 40 lines passing props into pages | `app.routes.ts` is **only** routes |

### 4.6 Routing

| | React Router | Angular Router |
|---|---|---|
| Routes defined in | JSX `<Route path element>` inside `App.jsx` | a plain array, `app.routes.ts` |
| Link | `<Link to="/channel">` | `<a routerLink="/channel">` |
| Active link class | `<NavLink>` | `routerLinkActive="active"` |
| Read `:videoId` | `const { videoId } = useParams()` | `videoId = input.required<string>()` (with `withComponentInputBinding()`) |
| Navigate in code | `navigate("/watch/" + id)` | `router.navigate(['/watch', id])` |
| Placeholder for the page | `<Outlet />` | `<router-outlet />` |
| 404 | `path="*"` | `path: '**'` |
| Page title | `<title>` in JSX (React 19) | `title:` on the route, or the `Title` service |
| `#trending` / scroll to top | wrote `ScrollToHash.jsx` ourselves | `withInMemoryScrolling({ anchorScrolling: 'enabled' })` |
| Protect a page | write it yourself | **route guard**: `canActivate: [authGuard]` |
| Lazy-load a page | `React.lazy(() => import(...))` | `loadComponent: () => import(...)` |
| Page transitions | extra library | `withViewTransitions()` |

### 4.7 Forms

**React** `UploadPage.jsx`: one state object, one change handler, `if` checks in submit:
```jsx
const [form, setForm] = useState({ title: "", duration: "" });
function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
if (form.title.trim().length < 5) { setError("Title must be at least 5 characters."); return; }
```

**Angular** `upload.ts`: a **reactive form**; the rules are declared once:
```ts
form = this.fb.group({
  title: ['', [Validators.required, Validators.minLength(5), uniqueTitleValidator(...)]],
  duration: ['', [Validators.required, Validators.pattern(/^\d{1,2}:[0-5]\d$/)]],
  chapters: this.fb.array<string>([]),
});
```
```html
<form [formGroup]="form" (ngSubmit)="submit()">
  <input formControlName="title" />
  @if (form.controls.title.hasError('minlength')) { Title must be at least 5 characters. }
```

| | React | Angular |
|---|---|---|
| Built in? | no (people add Formik / React Hook Form) | yes: `FormsModule` and `ReactiveFormsModule` |
| Two styles | one | **template-driven** (Comments, Home) and **reactive** (Upload, Login) |
| Validation | your own `if`s | `Validators.*` + custom validator functions |
| Knows touched / dirty / valid | you track it yourself | every control knows it |
| Dynamic list of fields | manage an array in state | `FormArray` (the chapters list) |
| Unit test the rules | render the component | set values, read `.valid`, no HTML needed |

### 4.8 Things Angular has that React does not

| Angular feature | What it does in RTube | React would need... |
|---|---|---|
| **Directives** | `appHighlight` (row hover), `appTooltip`, `appScrollTo` (smooth scroll), `appReadTime` (article read time), `*appIfLoggedIn` | a custom hook **plus** spreading props on every element |
| **Directive Composition API** | `appInteractiveCard` = Highlight + Tooltip in one attribute | no equivalent |
| **Pipes** | `views`, `compactNumber`, `number`, `date`, `uppercase`, `titlecase`, `slice`, `json` | helper functions called by hand |
| **Dependency Injection** | services, `LOCALE_ID` = `en-IN` for every pipe | Context + Providers |
| **Route guards** | `/upload`, `/studio` need login | hand-written redirect components |
| **CLI generators** | `ng generate component/directive/pipe/service/guard/module` | create files by hand |
| **Built-in testing** | `npm test`, 56 Vitest tests | install and configure yourself |
| **Style encapsulation** | `category-filter.css` affects only that component | CSS Modules or a CSS-in-JS library |
| **Sanitizing `[innerHTML]`** | the formatted HTML description is cleaned automatically | `dangerouslySetInnerHTML` (no cleaning) |

### 4.9 Things that are simpler in React

Be honest with students. Angular is not better at everything:

- **Less to learn on day one.** A React component is just a function. Angular adds classes, decorators,
  TypeScript, DI, templates, modules and RxJS.
- **More files.** Every Angular component is 2–3 files; React is 1.
- **JSX is "just JavaScript".** You use `.map()`, `if` and variables. Angular has its own template syntax
  (`@for`, `track`, pipes) to learn.
- **Freedom.** React lets you pick any router, form or state library. (This is also React's weakness: every company's React stack is different.)
- **Host elements.** Angular keeps a tag for each component (`<app-video-card>`), which can break CSS
  layouts. We had to add `app-video-card { display: contents; }` so the flex grid kept working
  (see `angular-additions.css`). React leaves no wrapper tag.
- **Whitespace.** Angular removes whitespace-only gaps between tags, so
  `<strong>You</strong> <small>just now</small>` printed "Youjust now". We used `&nbsp;` (see `comments.html`).

---

## 5. Problems each step solved

| Problem in plain HTML/JS | React's fix | Angular's fix (and what it adds) |
|---|---|---|
| Header copy-pasted in 5 files | `Header` component | `Header` component (`ng g c`) |
| Video facts typed 3 times | `videos.js` array | `videos.ts` **typed** as `Video[]`: typos caught |
| Every thumbnail opened the same page | `/watch/:videoId` + `useParams` | `/watch/:videoId` + `input()` binding |
| Dark mode lost on page change | Context + `useEffect` + localStorage | `ThemeService` + `effect()` |
| `getElementById` + `innerText` everywhere | state → re-render | signals → only the changed part updates |
| Like count and colour out of sync | both from state | both from signals |
| `prompt()` pop-ups | controlled form | template-driven form with `ngModel` |
| No validation on upload | `if` checks | **reactive form** with validators + `FormArray` |
| Studio page missing | `StudioPage` | `Studio` **behind a login guard** |
| No login at all | – | `AuthService` + `authGuard` + `Login` page |
| Numbers formatted by hand | `toLocaleString("en-IN")` | `number` pipe + `LOCALE_ID` (DI) |
| `#comments` jump is instant | `ScrollToHash` component | router anchor scrolling + `appScrollTo` (smooth) |
| No tests | – | 56 unit tests out of the box |

---

## 6. When companies choose which

| Choose **React** when... | Choose **Angular** when... |
|---|---|
| a small team wants to move fast and pick its own tools | a large team needs **one standard way** to build everything |
| the product is mostly UI (marketing sites, startups) | the product is a big business app (banking, insurance, ERP, admin portals) |
| you also want React Native for mobile | you want TypeScript, testing and structure enforced from day one |

> **Placement tip:** service companies (Infosys, TCS, Wipro, Accenture, Cognizant) maintain **many Angular
> projects** for enterprise clients, and many older ones use NgModules. Learn to read **both** styles:
> `@Injectable({ providedIn: 'root' })` + NgModules (old) and `@Service()` + standalone + signals (new).

---

## 7. Quick quiz (React → Angular)

1. React `props` are called ______ in Angular. *(inputs)*
2. Write `onClick={save}` in Angular. *(`(click)="save()"`)*
3. What replaces `{list.map(x => <li key={x.id}>…)}`? *(`@for (x of list; track x.id) { <li>…</li> }`)*
4. Where does RTube Angular keep the `videos` list, and how does `SubscribeButton` get it? *(VideoService; `inject(VideoService)`)*
5. What is the Angular name for `useEffect`? Why is there no dependency array? *(`effect()`; signals track their own dependencies)*
6. Name two Angular features React has no built-in equivalent for. *(directives, pipes, DI, guards, CLI generators…)*
7. Why did we add `app-video-card { display: contents; }`? *(Angular keeps a host tag that broke the flex grid)*
