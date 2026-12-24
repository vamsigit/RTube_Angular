# Angular topics, taught through RTube

> Every topic in the syllabus is a **real feature** of `RTube_Angular`. For each one this guide gives:
> **where it is** in the code, **the idea**, **the code**, **a live demo** and **an exercise**.
>
> Read `react-vs-angular.md` first if students have just finished React.

**Contents**

1. [What is Angular?](#1-what-is-angular)
2. [Setting up the templates and Creating Components using CLI](#2-setting-up-the-templates-and-creating-components-using-cli)
3. [Define Basics of components](#3-define-basics-of-components)
4. [Nesting Components](#4-nesting-components)
5. [Data Binding in Angular](#5-data-binding-in-angular): Property, Event, Two-way, Style
6. [Working with Built-in Control Flow](#6-working-with-built-in-control-flow)
7. [What is Dependency Injection?](#7-what-is-dependency-injection)
8. [Pipes](#8-pipes)
9. [Forms (template-driven)](#9-forms-template-driven)
10. [Reactive Forms](#10-reactive-forms)
11. [Authentication](#11-authentication)
12. [What is Directives? / Working with Angular Directives](#12-what-is-directives--working-with-angular-directives)
13. [Using attribute directives to handle the appearance of elements](#13-using-attribute-directives-to-handle-the-appearance-of-elements)
14. [Creating a directive to calculate the read time for articles](#14-creating-a-directive-to-calculate-the-read-time-for-articles)
15. [Creating a directive that allows you to vertically scroll to an element](#15-creating-a-directive-that-allows-you-to-vertically-scroll-to-an-element)
16. [Applying multiple directives to the same element using the Directive Composition API](#16-applying-multiple-directives-to-the-same-element-directive-composition-api)
17. [Angular Modules](#17-angular-modules)
18. [Animations](#18-animations)
19. [Unit Testing](#19-unit-testing)
20. [Suggested class plan](#20-suggested-class-plan)

---

## 1. What is Angular?

**Angular** is a complete **framework** from Google for building **Single Page Applications (SPAs)** with
**TypeScript**. You write components; Angular draws them and keeps the screen in sync with your data.

| Comes in the box | In RTube |
|---|---|
| Components + templates | `components/`, `pages/` |
| Router | `app.routes.ts` |
| Forms (2 kinds) | Comments/Home (template-driven), Upload/Login (reactive) |
| Dependency Injection | `services/` |
| Directives and pipes | `directives/`, `pipes/` |
| Animations | `animate.enter` / `animate.leave` |
| HTTP client | (next step: load videos from a server) |
| Testing (Vitest) | every `*.spec.ts` |
| CLI | `ng new`, `ng generate`, `ng serve`, `ng test`, `ng build` |

**A tiny history (students get confused):**
- **AngularJS (1.x, 2010)**: old, JavaScript, `$scope`. **Dead since 2022.** Not what we learn.
- **Angular (2+, 2016 → today)**: TypeScript, components. A new major version every 6 months. We use **Angular 22**.
- Modern Angular (v17+) changed a lot: **standalone components**, **signals**, **`@if`/`@for`**, **zoneless**.
  Older company code uses NgModules, `*ngIf`/`*ngFor` and `@Input()`. We show both where it matters.

**How RTube Angular starts** (compare with React's `main.jsx`):
```html
<!-- src/index.html -->
<app-root></app-root>
```
```ts
// src/main.ts
bootstrapApplication(App, appConfig);
```
Angular finds `<app-root>`, draws the `App` component (`app.ts` / `app.html`) inside it, and from then on
swaps pages inside `<router-outlet />` without reloading.

**Demo:** DevTools → Network. Click between pages: no new HTML downloads (SPA). Open **Upload** after
logging in: a small `upload` chunk downloads only then (**lazy loading**, see `app.routes.ts`).

---

## 2. Setting up the templates and Creating Components using CLI

### Install and create
```bash
npm install -g @angular/cli          # once per computer (or use npx)
ng new rtube-angular --style=css --routing --ssr=false
cd rtube-angular
ng serve                             # http://localhost:4200 (npm start does the same)
```

### Generate the pieces (exactly what we ran for RTube)
```bash
ng generate component components/header       # short: ng g c components/header
ng g c components/video-card
ng g c pages/home
ng g directive directives/read-time            # ng g d
ng g pipe pipes/views                          # ng g p
ng g service services/video                    # ng g s
ng g guard guards/auth                         # functional CanActivate guard
ng g module shared/ui                          # ng g m (NgModule)
```

`ng g c components/header` creates **4 files**:

| File | Purpose |
|---|---|
| `header.ts` | the class: data + methods |
| `header.html` | the **template** (HTML + Angular syntax) |
| `header.css` | styles that apply **only** to this component |
| `header.spec.ts` | a unit test |

Useful flags: `--inline-template` (`-t`), `--inline-style` (`-s`), `--skip-tests`, `--dry-run` (show, don't write).

### Setting up the templates
We reused the HTML project's **`style.css`** unchanged (it is listed in `angular.json` → `"styles"`), and
moved each page's HTML into a component template:

| Plain HTML file | Angular template |
|---|---|
| `<header>` block in 5 files | `components/header/header.html` (once) |
| `index.html` `<main>` | `pages/home/home.html` |
| `watch.html` | `pages/watch/watch.html` |
| `table-videos.html` | `pages/table/table.html` |
| `channel.html` | `pages/channel/channel.html` |
| `upload.html` ("coming soon") | `pages/upload/upload.html` (a real reactive form) |

Then we replaced typed-in data with bindings: `<h1>eTube</h1>` → `<h1>{{ siteName }}</h1>`.

**Exercise:** `ng g c components/badge --inline-template --inline-style --dry-run`. What would be created?
Run it without `--dry-run`, then use `<app-badge />` in `home.html`.

---

## 3. Define Basics of components

A **component** = a TypeScript **class** + a **template** + optional **styles**, joined by the `@Component` decorator.

```ts
// components/header/header.ts
@Component({
  selector: 'app-header',                     // the custom tag: <app-header />
  imports: [RouterLink, RouterLinkActive, TitleCasePipe, ThemeButton, IfLoggedIn],
  templateUrl: './header.html',               // or template: `...` inline
})
export class Header {
  protected readonly siteName = SITE_NAME;    // anything here can be used in the template
  protected readonly auth = inject(AuthService);
  logout(): void { ... }
}
```

| Part | Meaning |
|---|---|
| `selector` | the tag name used in other templates. Prefix `app-` avoids clashes with real HTML tags |
| `imports` | what **this** template uses: other components, directives, pipes (a "standalone" component) |
| `templateUrl` / `template` | the HTML |
| `styleUrl` / `styles` | the CSS, **encapsulated**: it only affects this component (see `category-filter.css`) |
| class fields | data the template can show |
| class methods | functions the template can call |
| `input()` / `output()` / `model()` | how a component talks to its parent (next section) |

**Lifecycle (just the names, for interviews):** `constructor` → `ngOnInit` → `ngOnChanges` → `ngAfterViewInit` →
`ngOnDestroy`. With signals we mostly use `computed()` / `effect()` / `afterRenderEffect()` instead (see `read-time.ts`).

**Inline vs file template:** `theme-button.ts`, `like-button.ts`, `share-button.ts`, `subscribe-button.ts`,
`not-found.ts` use inline templates because they are tiny. The rest use `.html` files.

---

## 4. Nesting Components

Components are used **inside** other components' templates, forming a tree:

```
App (app.html)
├── Header            <app-header />
│   └── ThemeButton   <app-theme-button />
├── Sidebar           <app-sidebar />          (only on Home)
├── <router-outlet>   ← current page:
│   └── Watch
│       ├── LikeButton, ShareButton, SubscribeButton
│       ├── Comments  <app-comments [comments]="v.comments" (added)="addComment($event)" />
│       └── VideoCard × 4   (Up next)
└── Footer            <app-footer />
```

**Rule:** to use a child, the parent must list it in `imports`:
```ts
@Component({ imports: [RouterOutlet, Header, Sidebar, Footer], ... })   // app.ts
```

### Parent → child: `input()`
```ts
// like-button.ts
readonly initialLikes = input.required<number>();
```
```html
<!-- watch.html -->
<app-like-button [initialLikes]="v.likes" />
```

### Child → parent: `output()`
```ts
// comments.ts
readonly added = output<Comment>();
submit() { this.added.emit({ user: 'You', age: 'just now', text }); }
```
```html
<!-- watch.html: $event is what the child emitted -->
<app-comments [comments]="v.comments" (added)="addComment($event)" />
```

### Both ways: `model()`
```ts
// category-filter.ts
readonly selected = model<string>('All');
```
```html
<!-- home.html -->
<app-category-filter [categories]="categories" [(selected)]="category" />
```

**Demo:** In `home.html` change `layout="grid"` to `layout="table"`. Same child, different design.

**Exercise:** Create `components/video-stats` that takes `[video]` and shows "1.2M views · 9.8K likes".
Use it inside `video-card.html`.

---

## 5. Data Binding in Angular

**Data binding** connects the class (TypeScript) and the template (HTML). Four kinds:

```
           ┌──────────────── {{ value }}          interpolation  (class → screen, as text)
 CLASS ────┼──────────────── [property]="value"   property binding (class → element property)
   ▲       └──── [style.x] / [class.x]            style & class binding (class → CSS)
   │
   └──────────────────────── (event)="method()"   event binding (screen → class)

   [( ngModel )]="value"  = property + event together  two-way binding (both directions)
```

### 5.1 Interpolation `{{ }}`
```html
<h1>{{ siteName }}</h1>                         <!-- header.html -->
<h2>{{ greeting() }}</h2>                       <!-- home.html: a computed signal -->
```
Always prints **text**. A title like `<img onerror=alert(1)>` is shown as text, never run (no XSS).

### 5.2 Property binding `[property]="expression"`
```html
<img [src]="thumb()" [alt]="'Thumbnail: ' + video().title" />   <!-- video-card.html -->
<a [href]="'mailto:' + channel.email">                            <!-- channel.html -->
<input [type]="showPassword() ? 'text' : 'password'" />           <!-- login.html -->
<button [disabled]="commentForm.invalid">                         <!-- comments.html -->
<p [innerHTML]="v.descriptionHtml"></p>                           <!-- watch.html (sanitized) -->
```
Without `[ ]` the value is a plain string: `src="thumb()"` would literally look for a file called `thumb()`.

### 5.3 Event binding `(event)="statement"`
```html
<button (click)="logout()">Logout</button>                        <!-- header.html -->
<form (ngSubmit)="save()">                                        <!-- home.html: no page reload -->
<input type="range" (input)="wordsPerMinute.set(+$any($event.target).value)" />   <!-- articles.html -->
<app-comments (added)="addComment($event)" />                     <!-- a component output -->
```
Key events have shortcuts: `(keyup.enter)="search()"`.

### 5.4 Two-way data binding `[(ngModel)]`
"Banana in a box" `[( )]`: property binding + event binding in one.
```html
<!-- home.html: needs FormsModule in imports -->
<input name="name" [(ngModel)]="name" />
<p class="preview">Typing: {{ name || '...' }}</p>       <!-- updates on every key press -->
```
Our own two-way binding with `model()`: `<app-category-filter [(selected)]="category" />`.

React needs `value={name} onChange={e => setName(e.target.value)}` for the same thing.

### 5.5 Style binding and class binding
```html
<!-- one style -->
<small [style.color]="form.controls.title.value.length > 70 ? '#cc0000' : null">   <!-- upload.html -->
<!-- a style with a unit -->
<span class="like-bar" [style.width.%]="(v.likes / maxLikes()) * 100"></span>      <!-- studio.html -->
<!-- one class -->
<button class="btn" [class.active]="liked()">                                       <!-- like-button.ts -->
<div [class.home]="isHome()">                                                       <!-- app.html -->
<!-- many at once (objects) -->
<div [class]="{ active: liked(), big: size() > 10 }" [style]="{ 'font-size.px': 14 }">
```

**Demo:** Upload page: type a long title and watch the counter turn red (style binding). Studio: the green
likes bars are widths calculated from data.

**Exercise:** On the Watch page, make the title `<h2>` turn teal with `[style.color]` when the video has more
than 10,000 likes, and add `[class.private]` when `visibility === 'private'`.

---

## 6. Working with Built-in Control Flow

Angular 17+ has control flow **built into the template**. No imports needed.

```html
<!-- @if / @else if / @else  (app.html, upload.html) -->
@if (isHome()) { <app-sidebar /> }

@if (form.controls.title.hasError('required')) { Title is required. }
@else if (form.controls.title.hasError('minlength')) { At least 5 characters. }
@else { Title is too long. }

<!-- @if ... as: unwrap once (watch.html) -->
@if (video(); as v) { <h2>{{ v.title }}</h2> } @else { <app-not-found /> }

<!-- @for with track and @empty (home.html) -->
@for (video of videos(); track video.id) {
  <app-video-card [video]="video" />
} @empty {
  <p>No videos in "{{ category() }}" yet.</p>
}

<!-- implicit variables: $index $first $last $even $odd $count (header.html) -->
@for (link of navLinks; track link.label) {
  @if (!$first) { | }
  <a [routerLink]="link.path">{{ link.label }}</a>
}

<!-- @switch (video-card.html) -->
@switch (layout()) {
  @case ('compact') { ... }
  @default { ... }
}

<!-- @defer: load this part's code later (watch.html) -->
@defer (on viewport) { <app-comments ... /> } @placeholder { <h3>Comments</h3> }
```

**`track` is required.** It tells Angular how to recognise each item when the list changes (React's `key`).
Use a unique id: `track video.id`. Use `track $index` only for lists that never reorder.

**Old syntax you will see in company code:**
```html
<div *ngIf="isHome; else other">...</div>
<li *ngFor="let v of videos; trackBy: trackById">...</li>
<div [ngSwitch]="layout"><p *ngSwitchCase="'compact'">...</p></div>
```
`ng generate @angular/core:control-flow` converts old to new automatically.

**Demo:** Home → click the "Tools" chip, then a category with no videos: the `@empty` message appears.
Upload a video in that category and it fills.

**Exercise:** In `studio.html`, use `$even` to give every second row a grey background with `[class.even]`.

---

## 7. What is Dependency Injection?

**Dependency Injection (DI)** = a class does **not create** the things it needs. It **asks** for them, and
Angular **gives** (injects) them.

> **Analogy:** in a hostel you don't build your own kitchen. You ask the mess, and everyone gets food from
> the **same** kitchen. Angular is the mess manager; a service is the kitchen.

### Without DI (what we avoid)
```ts
export class SubscribeButton {
  videoService = new VideoService();   // ✗ a NEW copy: the Channel page would have a different one!
}
```

### With DI (RTube)
```ts
// services/video.ts
@Service()                              // Angular 22: one shared copy for the whole app
export class VideoService {
  readonly subscribed = signal(false);
  toggleSubscribe() { this.subscribed.update(s => !s); }
}

// components/subscribe-button/subscribe-button.ts
export class SubscribeButton {
  protected readonly videoService = inject(VideoService);  // ✓ the SAME copy everywhere
}
```
Because Channel and Watch both inject the **same** `VideoService`, subscribing on one page shows on the other.

| Words | Meaning |
|---|---|
| **service** | a class holding shared data/logic (`VideoService`, `AuthService`, `ThemeService`) |
| **provider** | the recipe for creating something (`@Service()`, or entries in `app.config.ts`) |
| **injector** | Angular's container that creates things and hands them out |
| **`inject(X)`** | "give me X" (or the older constructor style: `constructor(private x: X) {}`) |
| **singleton** | one shared copy (what `@Service()` / `providedIn: 'root'` gives) |

### Three ways to write a service (all three appear in jobs)
```ts
@Service()                                 // Angular 22+
@Injectable({ providedIn: 'root' })        // Angular 6–21: very common
@Injectable() + providers: [VideoService]  // very old: listed in an NgModule
```

### DI beyond services (RTube examples)
```ts
// app.config.ts: every number/date pipe in the app now formats the Indian way (12,00,000)
{ provide: LOCALE_ID, useValue: 'en-IN' }

inject(Router)       // navigation (upload.ts, login.ts)
inject(Title)        // the browser tab title (watch.ts)
inject(DOCUMENT)     // the page document, swappable in tests (theme.ts, scroll-to.ts)
inject(ElementRef)   // the element a directive sits on (read-time.ts)
inject(FormBuilder)  // builds reactive forms (upload.ts)
```

**Why DI matters:** (1) one shared copy, (2) no prop drilling, (3) **testing**: a test can give a component
a fake service instead of the real one.

**Exercise:** Create `ng g s services/history` that remembers the last 5 watched video ids in a signal.
Inject it in `watch.ts` (add on open) and in `home.ts` (show "Continue watching").

---

## 8. Pipes

A **pipe** formats a value **for display**, in the template, with `|`:
`{{ value | pipeName : param1 : param2 }}`

### Built-in pipes used in RTube

| Pipe | Example | Output | File |
|---|---|---|---|
| `number` | `{{ 250001 \| number }}` | `2,50,001` (en-IN) | `channel.html` |
| `date` | `{{ '2024-03-12' \| date: 'd MMMM y' }}` | `12 March 2024` | `channel.html` |
| `date` | `{{ today \| date: 'yyyy' }}` | `2026` | `footer.html` |
| `uppercase` | `{{ channel.location \| uppercase }}` | `GUNTUR, ANDHRA PRADESH` | `channel.html` |
| `titlecase` | `{{ 'priya.ece' \| titlecase }}` | `Priya.ece` | `header.html` |
| `slice` | `@for (v of upNext() \| slice: 0 : 4; ...)` | first 4 items | `watch.html` |
| `json` | `{{ form.getRawValue() \| json }}` | pretty object | `upload.html` |

Others to mention: `currency` (`{{ 499 | currency:'INR' }}` → ₹499.00), `percent`, `lowercase`, `async`.

### Custom pipes
```ts
// pipes/views-pipe.ts       ng g p pipes/views
@Pipe({ name: 'views' })
export class ViewsPipe implements PipeTransform {
  transform(value: string | null | undefined): number {
    const number = parseFloat(value ?? '');
    if (value?.endsWith('M')) return number * 1_000_000;
    if (value?.endsWith('K')) return number * 1_000;
    return number || 0;
  }
}
```
```html
<!-- studio.html: CHAINING two pipes: "1.2M" → 1200000 → "12,00,000" -->
<td>{{ v.views | views | number }}</td>
<!-- channel.html: a pipe with a parameter -->
<dd>{{ channel.totalViews | compactNumber: 'long' }}</dd>   <!-- 5.7 million -->
```
Remember to add the pipe to the component's `imports`.

**Pure vs impure:** pipes are **pure** by default: Angular re-runs `transform()` only when the input value
changes. That makes them fast inside long lists. (`pure: false` runs every check; avoid it.)

**Exercise:** Write a `duration` pipe: `'10:24' | duration` → `10 min 24 sec`. Use it on the Watch page.

---

## 9. Forms (template-driven)

Two kinds of forms in Angular:

| | Template-driven | Reactive |
|---|---|---|
| Module | `FormsModule` | `ReactiveFormsModule` |
| Rules written in | the **HTML** (`required`, `minlength`) | the **TypeScript** (`Validators.required`) |
| Binding | `[(ngModel)]` | `formControlName` |
| Good for | small forms | big forms, dynamic fields, testing |
| In RTube | Comments, Home "Personalise" | Upload, Login |

### Template-driven: the Comments form
```html
<!-- comments.html -->
<form #commentForm="ngForm" (ngSubmit)="submit(commentForm)">
  <input name="text" [(ngModel)]="text" required minlength="2" maxlength="300" #textModel="ngModel" />
  <button type="submit" [disabled]="commentForm.invalid">Comment</button>
</form>
@if (textModel.invalid && textModel.dirty) {
  <p class="form-error">A comment needs at least 2 characters.</p>
}
```
```ts
// comments.ts
submit(form: NgForm) {
  if (form.invalid) return;
  this.added.emit({ user: this.auth.user()?.name ?? 'You', age: 'just now', text: this.text.trim() });
  form.resetForm();
}
```

Key ideas:
- every input with `ngModel` **needs a `name`**
- `#commentForm="ngForm"` = a handle to the whole form (`.valid`, `.invalid`, `.value`, `resetForm()`)
- `#textModel="ngModel"` = a handle to one field (`.dirty`, `.touched`, `.errors`)
- `(ngSubmit)` already prevents the page reload
- Angular adds CSS classes automatically: `ng-valid`, `ng-invalid`, `ng-touched`, `ng-dirty`, `ng-pristine`

**Demo:** Watch page: type one letter → error appears; type two → button enables. Inspect the input in DevTools
and watch `ng-invalid` change to `ng-valid`.

---

## 10. Reactive Forms

The **whole form lives in TypeScript**; the HTML only connects to it.

```ts
// pages/upload/upload.ts
private readonly fb = inject(FormBuilder).nonNullable;

readonly form = this.fb.group({
  title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(80),
               hasLettersValidator, uniqueTitleValidator(() => this.videoService.videos().map(v => v.id))]],
  description: ['', Validators.maxLength(500)],
  duration: ['', [Validators.required, Validators.pattern(/^\d{1,2}:[0-5]\d$/)]],
  category: [CATEGORIES[0]],
  tags: [''],
  visibility: ['public' as 'public' | 'private'],
  chapters: this.fb.array<string>([]),          // a list that grows and shrinks
});
```
```html
<!-- upload.html -->
<form [formGroup]="form" (ngSubmit)="submit()" novalidate>
  <input formControlName="title" />
  @if (showError('title')) {
    @if (form.controls.title.hasError('duplicate')) { A video with this title already exists. }
  }

  <fieldset formArrayName="chapters">
    @for (chapter of chapters.controls; track chapter; let i = $index) {
      <input [formControlName]="i" />
      <button type="button" (click)="removeChapter(i)">✕</button>
    }
    <button type="button" (click)="addChapter()">+ Add chapter</button>
  </fieldset>
</form>
```

### The building blocks
| Class | Is | RTube |
|---|---|---|
| `FormControl` | one field | `title`, `duration` |
| `FormGroup` | a group of named fields | the whole upload form |
| `FormArray` | a list of fields | `chapters` |
| `FormBuilder` | shortcut to build them | `this.fb.group({...})` |
| `Validators` | built-in rules | `required`, `minLength`, `maxLength`, `pattern`, `email` |

### Custom validators (`validators/video-validators.ts`)
A validator is a function: return `null` when OK, or an errors object.
```ts
export const hasLettersValidator: ValidatorFn = (control) =>
  control.value && makeId(control.value) === '' ? { noLetters: true } : null;

export function uniqueTitleValidator(existingIds: () => string[]): ValidatorFn {   // a "factory"
  return (control) => existingIds().includes(makeId(control.value ?? '')) ? { duplicate: true } : null;
}
```

### Reading the form's state
```ts
form.valid / form.invalid           form.value / form.getRawValue()
form.controls.title.errors          form.controls.title.hasError('minlength')
form.controls.title.touched/dirty   form.markAllAsTouched()   form.reset()
form.valueChanges                   // an Observable: emits on every change (used for the live preview)
```

**Demo:** Upload page (log in first) → press **Upload** empty → both errors. Type `HTML Basics!` → "already
exists" (custom validator). Add 2 chapters, remove one. Click "Show form value (json pipe)".

**Exercise:** Add a "Thumbnail URL" field with `Validators.pattern(/^https?:\/\/.+\.(jpg|png)$/)` and show a
live `<img [src]>` preview when it is valid.

---

## 11. Authentication

**Authentication** = "who are you?" (login). **Authorization** = "what may you do?" (which pages).

RTube's flow:
```
Click "Studio" ──► authGuard runs ──► logged in? ── yes ──► Studio opens
                                          │
                                          no
                                          ▼
               /login?returnUrl=/studio ──► Login form ──► AuthService.login() ──► back to /studio
```

### The pieces
| File | Job |
|---|---|
| `services/auth.ts` | holds `user` signal, `isLoggedIn` computed, `login()`, `logout()`, saves to localStorage |
| `guards/auth-guard.ts` | `CanActivateFn`: let in, or redirect to `/login` with `returnUrl` |
| `app.routes.ts` | `canActivate: [authGuard]` on `upload` and `studio` |
| `pages/login/` | reactive login form, shows errors, navigates back to `returnUrl` |
| `directives/if-logged-in.ts` | `*appIfLoggedIn` shows "Login" or "Hi, name · Logout" in the header |

```ts
// guards/auth-guard.ts
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isLoggedIn()) return true;
  return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
```

> ⚠️ **Tell students clearly:** our `AuthService` **fakes** the server (any email + password `rtube123`) because
> the class has no backend yet. In a real app:
> 1. `login()` sends email + password to the server with `HttpClient.post('/api/login', ...)`.
> 2. The server checks the password (hashed in the database) and returns a **token** (usually a JWT).
> 3. The app stores the token and an **HTTP interceptor** adds `Authorization: Bearer <token>` to every request.
> 4. The **server** checks the token on every request. A guard only hides pages; it is **not** security.
>    Anyone can open DevTools and change localStorage.

**Demo:** Logged out → click **Studio** → redirected to login with `returnUrl`. Wrong password → shake animation.
Correct → back on Studio, header shows "Hi, …". Refresh: still logged in (localStorage). Logout.

**Exercise:** Add a `guestGuard` so a logged-in user who opens `/login` is sent to `/` instead.

---

## 12. What is Directives? / Working with Angular Directives

A **directive** is a class that adds **behaviour** to an element in a template. Three kinds:

| Kind | Changes | Examples |
|---|---|---|
| **Component** | is a directive **with its own template** | `<app-header>` |
| **Attribute directive** | how an existing element **looks/behaves** | `ngClass`, `ngStyle`, `ngModel`, RTube's `appHighlight`, `appTooltip`, `appScrollTo`, `appReadTime` |
| **Structural directive** (`*`) | **adds/removes** elements | `*ngIf`, `*ngFor` (old), RTube's `*appIfLoggedIn` |

### Built-in directives you will meet
```html
<div [ngClass]="{ active: liked, big: size > 10 }">
<div [ngStyle]="{ 'font-size.px': 14 }">
<input [(ngModel)]="name">
<a routerLink="/channel" routerLinkActive="active">   <!-- router directives -->
```

### Anatomy of a directive (RTube's `appTooltip`)
```ts
// ng g d directives/tooltip
@Directive({
  selector: '[appTooltip]',                         // [ ] = matches an ATTRIBUTE
  host: { '[attr.data-tooltip]': 'appTooltip() || null' },   // bind to the host element
})
export class Tooltip {
  readonly appTooltip = input('');                  // same name as selector → <b appTooltip="Hi">
}
```
```html
<button appTooltip="Copy this page's link">↗ Share</button>   <!-- share-button.ts -->
```

### A custom structural directive (`*appIfLoggedIn`)
```ts
export class IfLoggedIn {
  private template = inject(TemplateRef);      // the element, not drawn yet
  private container = inject(ViewContainerRef);// where to draw it
  readonly appIfLoggedIn = input<boolean | ''>(true);
  constructor() {
    effect(() => {
      const show = this.auth.isLoggedIn() === (this.appIfLoggedIn() !== false);
      show ? this.container.createEmbeddedView(this.template) : this.container.clear();
    });
  }
}
```
```html
<a *appIfLoggedIn="false" routerLink="/login">Login</a>
<span *appIfLoggedIn>Hi, {{ auth.user()?.name }} <button (click)="logout()">Logout</button></span>
```
The `*` is shorthand: Angular wraps the element in an `<ng-template>` and lets the directive decide.

### RTube's directives at a glance
| Directive | Kind | Used in | Topic |
|---|---|---|---|
| `appHighlight` | attribute | Studio rows, articles, video cards | appearance (§13) |
| `appTooltip` | attribute | Share button, articles, video cards | appearance |
| `appReadTime` | attribute | Articles, Watch description | read time (§14) |
| `appScrollTo` | attribute | Watch, Footer, Articles TOC | vertical scroll (§15) |
| `appInteractiveCard` | attribute + `hostDirectives` | VideoCard | composition (§16) |
| `*appIfLoggedIn` | structural | Header | auth (§11) |

---

## 13. Using attribute directives to handle the appearance of elements

**Goal:** a reusable way to highlight anything on hover, in any colour, without writing JS on each page.

```ts
// directives/highlight.ts
@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'active.set(true)',               // EVENT binding on the host
    '(mouseleave)': 'active.set(false)',
    '(focusin)':    'active.set(true)',               // keyboard users too
    '(focusout)':   'active.set(false)',
    '[style.backgroundColor]': "active() ? (appHighlight() || 'rgba(15, 157, 138, 0.12)') : null",  // STYLE binding
    '[class.highlighted]': 'active()',                // CLASS binding
  },
})
export class Highlight {
  readonly appHighlight = input('');                  // the colour
  readonly active = signal(false);
}
```
```html
<tr appHighlight="rgba(255, 200, 0, 0.18)">   <!-- studio.html: yellow rows -->
<article appHighlight="rgba(15, 157, 138, 0.06)">   <!-- articles.html: faint teal -->
```

**Why `host:` and not `document.querySelector`?** Angular manages the element for us: works with any number
of elements, cleans up listeners automatically, works in tests and on the server.
(Older code uses `@HostListener('mouseenter')` and `@HostBinding('style.backgroundColor')`. Same idea.)

**Demo:** Studio → move the mouse down the table. Tab through Articles with the keyboard: the focus also highlights.

**Exercise:** Write `appUnderline` that adds `text-decoration: underline` on hover, with an input for the colour.

---

## 14. Creating a directive to calculate the read time for articles

**Goal:** show "⏱ 2 min read" on every article, **calculated from the real text**, not typed by hand.

```ts
// directives/read-time.ts        ng g d directives/read-time
@Directive({ selector: '[appReadTime]', exportAs: 'readTime' })
export class ReadTime {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);  // the element we sit on

  readonly wordsPerMinute = input(200);      // configurable speed
  readonly readTimeChange = output<number>(); // tell the parent
  readonly words = signal(0);
  readonly minutes = signal(0);

  constructor() {
    afterRenderEffect(() => {                 // after Angular has put the text on screen
      const words = countWords(this.host.nativeElement.textContent ?? '');
      const minutes = Math.max(1, Math.ceil(words / this.wordsPerMinute()));   // round UP, min 1
      this.words.set(words);
      if (minutes !== this.minutes()) { this.minutes.set(minutes); this.readTimeChange.emit(minutes); }
    });
  }
}
export function countWords(text: string): number {
  const t = text.trim();
  return t === '' ? 0 : t.split(/\s+/).length;
}
```
```html
<!-- pages/articles/articles.html -->
<strong>⏱ {{ rt.minutes() }} min read</strong> ({{ rt.words() }} words)

<div appReadTime #rt="readTime"
     [wordsPerMinute]="wordsPerMinute()"
     (readTimeChange)="onReadTime(a.id, $event)">
  @for (p of a.paragraphs; track $index) { <p>{{ p }}</p> }
</div>
```

Concepts this one directive teaches:
1. `inject(ElementRef)`: get the **host** element
2. `afterRenderEffect`: wait until the text is rendered, re-run when `wordsPerMinute` changes
3. `exportAs` + `#rt="readTime"`: use the directive's values **elsewhere** in the template (the meta line is *above* the text)
4. `input()` for configuration and `output()` to report back (the page adds up the **total** reading time)
5. Pure helper `countWords` → easy to unit test (`read-time.spec.ts`)

It is reused on the Watch page for the video description: write once, use anywhere.

**Demo:** Articles → drag the "words per minute" slider: every article's minutes and the total recalculate.
Add a paragraph to `data/articles.ts`: the number goes up by itself.

**Exercise:** Add an input `showWords = input(false)` and make the directive also set a `title` attribute
on the host ("327 words") using `host: { '[attr.title]': ... }`.

---

## 15. Creating a directive that allows you to vertically scroll to an element

**Problem:** `<a href="#comments">` jumps instantly, and in an SPA the router may handle `#` links unexpectedly.
React's footer had `onClick={(e) => { e.preventDefault(); window.scrollTo(0, 0); }}` pasted wherever needed.

```ts
// directives/scroll-to.ts
@Directive({
  selector: '[appScrollTo]',
  host: {
    '(click)': 'scroll($event)',
    '[attr.href]': "'#' + appScrollTo()",      // still a real link for screen readers / Ctrl+click
  },
})
export class ScrollTo {
  private readonly document = inject(DOCUMENT);
  readonly appScrollTo = input.required<string>();   // element id, or "top"
  readonly scrollOffset = input(0);                  // leave space for a sticky header

  scroll(event: Event) {
    event.preventDefault();
    const window = this.document.defaultView!;
    if (this.appScrollTo() === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const target = this.document.getElementById(this.appScrollTo());
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - this.scrollOffset();
    window.scrollTo({ top, behavior: 'smooth' });    // vertical + animated
    target.focus({ preventScroll: true });           // keyboard focus follows
  }
}
```
```html
<a appScrollTo="comments">Jump to comments</a>                 <!-- watch.html -->
<a appScrollTo="top">Back to top</a>                           <!-- footer.html -->
<a [appScrollTo]="a.id" [scrollOffset]="10">{{ a.title }}</a>  <!-- articles.html table of contents -->
```

**The maths, for the board:** `getBoundingClientRect().top` = distance from the **top of the screen**;
`window.scrollY` = how far the page is **already** scrolled. Their sum is the element's position from
the top of the **page**.

**Also know:** the router can scroll to `#fragments` itself:
`withInMemoryScrolling({ anchorScrolling: 'enabled' })` in `app.config.ts` handles links like
`routerLink="/" fragment="trending"` across pages.

**Exercise:** Add `scrollBehavior = input<'smooth' | 'instant'>('smooth')`, and make the Chapters list on the
Watch page scroll to the comments when clicked.

---

## 16. Applying multiple directives to the same element (Directive Composition API)

**Problem:** every video card should highlight on hover, show a tooltip, be keyboard-focusable and have a focus
ring. Without composition, every usage needs:
```html
<div appHighlight appTooltip="..." tabindex="0" class="interactive-card">
```
Someone will forget one.

**Solution:** `hostDirectives`: one directive that brings others along.
```ts
// directives/interactive-card.ts
@Directive({
  selector: '[appInteractiveCard]',
  hostDirectives: [
    { directive: Highlight, inputs: ['appHighlight: highlightColor'] },  // expose + rename input
    { directive: Tooltip,   inputs: ['appTooltip: tooltip'] },
  ],
  host: { class: 'interactive-card', tabindex: '0' },
})
export class InteractiveCard {}
```
```html
<!-- video-card.html: ONE attribute, THREE directives -->
<div class="video-card" appInteractiveCard [tooltip]="video().description">
```

Rules to remember:
- host directives must be **standalone**
- their inputs/outputs are **hidden** unless you list them in `inputs: [...]` / `outputs: [...]`
- you can **rename** them: `'appTooltip: tooltip'`
- Angular creates the host directives **before** the directive that lists them
- it also works on **components**: `@Component({ hostDirectives: [...] })`

**Demo:** Home → hover a card (teal highlight + tooltip with the description). Press Tab: cards get a focus ring.
In DevTools the `<div>` has `data-tooltip`, `tabindex="0"` and `class="interactive-card"`, all from one attribute.

**Exercise:** Add a `PressEffect` directive (scales to 0.98 on `mousedown`) and compose it into `InteractiveCard`.

---

## 17. Angular Modules

Before Angular 14 **everything** belonged to an **NgModule**. Today components are **standalone**, but
NgModules are still in most company projects, so students must read them.

```ts
// shared/ui/ui-module.ts        ng g m shared/ui
const SHARED = [Highlight, Tooltip, ScrollTo, ReadTime, ViewsPipe, CompactNumberPipe];

@NgModule({
  declarations: [SectionHeading],                  // non-standalone things that BELONG here
  imports: [CommonModule, ...SHARED],              // what this module needs
  exports: [SectionHeading, CommonModule, ...SHARED],  // what importers may use
})
export class UiModule {}
```
```ts
// shared/ui/section-heading.ts: the OLD component style
@Component({ selector: 'app-section-heading', standalone: false, template: `...` })
export class SectionHeading {
  @Input({ required: true }) title = '';   // old @Input() decorator
  @Input() count?: number;
}
```
```ts
// pages/articles/articles.ts: ONE import gives all shared directives, pipes and SectionHeading
@Component({ imports: [RouterLink, UiModule], ... })
```

| NgModule field | Meaning |
|---|---|
| `declarations` | components/directives/pipes **owned** by this module (must be `standalone: false`) |
| `imports` | other modules (or standalone pieces) needed by the declarations |
| `exports` | what becomes available to anyone importing this module |
| `providers` | services available to this module (old way; today `@Service()` / `app.config.ts`) |
| `bootstrap` | the root component (old `AppModule` only) |

**Old app vs RTube:**
```ts
// OLD: app.module.ts
@NgModule({ declarations: [AppComponent, HeaderComponent, ...], imports: [BrowserModule, AppRoutingModule],
            bootstrap: [AppComponent] })
export class AppModule {}
platformBrowserDynamic().bootstrapModule(AppModule);

// NEW: main.ts
bootstrapApplication(App, appConfig);
```

Common built-in modules: `CommonModule` (pipes, `ngClass`…), `FormsModule`, `ReactiveFormsModule`, `RouterModule`, `HttpClientModule` (old).

**Exercise:** Move `CategoryFilter` into `UiModule`'s `imports`/`exports`, and use it in Articles through the module.

---

## 18. Animations

Angular 20.2+ animates elements entering and leaving the page with **two template attributes and plain CSS**:

```html
<!-- comments.html: every new comment slides in -->
<li animate.enter="slide-in">...</li>

<!-- upload.html: chapter rows slide in, and fade out BEFORE they are removed -->
<div class="chapter-row" animate.enter="slide-in" animate.leave="fade-out">

<!-- login.html: the error shakes -->
<p class="form-error" animate.enter="shake">{{ error() }}</p>
```
```css
/* angular-additions.css */
@keyframes slide-in-kf { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
@keyframes fade-out-kf { to { opacity: 0; transform: translateX(16px); } }
.slide-in { animation: slide-in-kf 0.35s ease-out; }
.fade-out { animation: fade-out-kf 0.25s ease-in forwards; }

@media (prefers-reduced-motion: reduce) { .slide-in, .fade-out { animation: none; } }   /* accessibility */
```

- `animate.enter="cls"`: Angular adds `cls` when the element appears (from `@if`, `@for`…).
- `animate.leave="cls"`: Angular adds `cls` and **waits for the animation to finish** before removing the element.
  Plain CSS cannot do this alone, because the element is already gone.
- `(animate.enter)="fn($event)"`: call a function instead (for JS animation libraries).

**Page transitions:** `withViewTransitions()` in `app.config.ts` cross-fades between routes with the browser's
View Transitions API, in one line.

**The older API (still in many projects):** the `@angular/animations` package with `trigger`, `state`,
`style`, `animate`, `transition`:
```ts
animations: [trigger('fade', [transition(':enter', [style({ opacity: 0 }), animate('300ms', style({ opacity: 1 }))])])]
// template: <li @fade>
```
It is now deprecated in favour of `animate.enter` / `animate.leave`. Recognise it, but write new code with CSS.

**Demo:** Upload → add and remove chapters. Watch → post a comment. Login → wrong password. Turn on "reduce motion"
in Windows settings (Accessibility → Visual effects → Animation effects off) and repeat.

**Exercise:** Make video cards fade in when the Home category filter changes (`animate.enter` on `<app-video-card>`).

---

## 19. Unit Testing

```bash
npm test            # ng test → Vitest, re-runs on save
npx ng test --watch=false        # run once (CI)
```
Result today: **17 test files, 56 tests, all passing.**

| What | Test file | Technique |
|---|---|---|
| Pipe | `pipes/views-pipe.spec.ts`, `compact-number-pipe.spec.ts` | `new ViewsPipe().transform(...)`: no Angular needed |
| Service | `services/video.spec.ts`, `auth.spec.ts`, `theme.spec.ts` | `TestBed.inject(VideoService)` |
| Guard | `guards/auth-guard.spec.ts` | `TestBed.runInInjectionContext(...)` |
| Component | `like-button.spec.ts`, `comments.spec.ts`, `video-card.spec.ts` | `TestBed.createComponent`, `setInput`, click, read DOM |
| Directive | `read-time`, `highlight`, `scroll-to`, `interactive-card`, `if-logged-in` `.spec.ts` | a tiny **test host** component |
| Reactive form | `pages/upload/upload.spec.ts`, `login.spec.ts` | set values, check `.valid` / `.hasError()` |
| App | `app.spec.ts` | header + footer render |

### The vocabulary
```ts
describe('LikeButton', () => {                  // a group
  beforeEach(async () => { ... });              // runs before EVERY test (fresh start)
  it('adds one like on click', async () => {    // one test
    button.click();                             // act like a user
    await fixture.whenStable();                 // let Angular update the screen
    expect(button.textContent).toContain('9,801');   // the check
  });
});
```
**Arrange → Act → Assert:** set up, do one thing, check one result.

### Example: testing a component (`like-button.spec.ts`)
```ts
fixture = TestBed.createComponent(LikeButton);
fixture.componentRef.setInput('initialLikes', 9800);   // like [initialLikes]="9800"
await fixture.whenStable();
button = fixture.nativeElement.querySelector('button');
button.click();
await fixture.whenStable();
expect(button.classList).toContain('active');
```

### Example: testing a directive with a host (`read-time.spec.ts`)
```ts
@Component({
  imports: [ReadTime],
  template: `<div appReadTime #rt="readTime" [wordsPerMinute]="wpm()">{{ text() }}</div>
             <span class="result">{{ rt.minutes() }} min</span>`,
})
class TestHost { text = signal(words(400)); wpm = signal(200); }

it('shows 2 min for 400 words at 200 wpm', async () => {
  const fixture = TestBed.createComponent(TestHost);
  await fixture.whenStable();
  expect(fixture.nativeElement.querySelector('.result').textContent).toContain('2 min');
});
```

### Fakes / spies (`scroll-to.spec.ts`, `upload.spec.ts`)
```ts
const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});   // a fake that records calls
...
expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
```

**Demo (TDD feel):** change `Math.ceil` to `Math.round` in `read-time.ts` and save. The "401 words is 3 minutes"
test turns red. Undo it and the test turns green.

**Exercise:** Write `history.spec.ts` for the service from §7: adding a 6th id drops the oldest.

---

## 20. Suggested class plan

| Session | Topics | RTube files | Hands-on |
|---|---|---|---|
| 1 | What is Angular, React vs Angular, CLI, setting up templates | `react-vs-angular.md`, `main.ts`, `app.*` | `ng new`, `ng g c`, move a page's HTML into a template |
| 2 | Component basics, nesting, inputs/outputs | `header`, `video-card`, `comments`, `watch` | build `video-stats` (§4 exercise) |
| 3 | Data binding: interpolation, property, event, two-way, style/class | `home`, `upload`, `studio`, `like-button` | §5 exercise |
| 4 | Built-in control flow (`@if`, `@for`, `@switch`, `@defer`) | `home`, `video-card`, `watch` | §6 exercise |
| 5 | Dependency Injection + services + signals | `services/*`, `subscribe-button` | history service (§7) |
| 6 | Pipes (built-in + custom) | `pipes/*`, `channel`, `studio` | `duration` pipe |
| 7 | Template-driven forms → Reactive forms | `comments`, `home`, `upload`, `validators/` | thumbnail URL field |
| 8 | Authentication: service, guard, login, structural directive | `auth`, `auth-guard`, `login`, `if-logged-in` | `guestGuard` |
| 9 | Directives: what/kinds, attribute directives for appearance | `highlight`, `tooltip` | `appUnderline` |
| 10 | Read-time directive + scroll-to directive | `read-time`, `scroll-to`, `articles` | §14 / §15 exercises |
| 11 | Directive Composition API + Angular Modules | `interactive-card`, `shared/ui` | `PressEffect`, move into UiModule |
| 12 | Animations + Unit testing | `angular-additions.css`, `*.spec.ts` | write `history.spec.ts` |

### Interview questions to close the course
1. Component vs directive vs pipe?
2. Four kinds of data binding, with syntax.
3. Template-driven vs reactive forms: when to use which?
4. What is DI? What does `@Service()` / `providedIn: 'root'` do?
5. Attribute vs structural directive. Why the `*`?
6. What problem does the Directive Composition API solve?
7. What is an NgModule? `declarations` vs `imports` vs `exports`?
8. Pure vs impure pipe.
9. What does `track` do in `@for`?
10. Is a route guard real security? Why not?
11. `signal` vs `computed` vs `effect`.
12. How do you test a directive?
