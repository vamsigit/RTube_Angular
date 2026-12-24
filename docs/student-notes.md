# RTube in Angular: simple notes for students

You built RTube in **HTML/CSS/JS**, then in **React**. This is the **same website a third time**, built with
**Angular**. These notes use everyday language. The detailed guide is `angular-topics-guide.md`.

## 1. React vs Angular in one picture

> **React** is like buying a strong engine. You choose the wheels, seats and music system yourself.
> **Angular** is like buying the full car from one company. Everything fits, and there is one standard way to do each job.

Angular gives you, in the box: pages (router), forms, sharing data (services), small helpers (pipes and
directives), animations, tests and a command-line tool (the CLI) that creates files for you.

## 2. The big words

| Angular word | Think of it as | In RTube |
|---|---|---|
| **Component** | a LEGO brick (same as React) | `Header`, `VideoCard`, `LikeButton` |
| **Template** | the brick's HTML, in its own `.html` file | `header.html` |
| **Input** | React's props: details given to a brick | `[video]="video"` |
| **Output** | the brick shouting back to its parent | `(added)="addComment($event)"` |
| **Signal** | React's state: a scoreboard everyone watches | `likes()`, `dark()` |
| **Service** | the college office: one place everyone goes for the same information | `VideoService` keeps all videos |
| **Dependency Injection** | asking the office instead of building your own office | `inject(VideoService)` |
| **Pipe** | a filter on a camera: same photo, nicer look | `{{ 9800 \| compactNumber }}` → 9.8K |
| **Directive** | a sticker you put on any element to give it a superpower | `appHighlight`, `appReadTime` |
| **Guard** | the security guard at the gate | Studio needs a login |
| **Module** | a box that packs many bricks together | `UiModule` |

## 3. Four ways the HTML talks to the code (data binding)

| Symbol | Direction | Example | Meaning |
|---|---|---|---|
| `{{ }}` | code → screen | `{{ video.title }}` | print it |
| `[ ]` | code → element | `[src]="thumb"` | set this property |
| `( )` | screen → code | `(click)="like()"` | when this happens, run that |
| `[( )]` | both ways | `[(ngModel)]="name"` | keep the box and the variable the same |

Memory trick: **square = into the element, round = out of the element, both = banana in a box `[()]`.**

Style binding is just `[ ]` on a style: `[style.color]="'red'"`, `[class.active]="liked"`.

## 4. If and loops inside HTML

```html
@if (video.isNew) { <span>NEW</span> }

@for (video of videos; track video.id) {
  <app-video-card [video]="video" />
} @empty {
  <p>No videos yet.</p>
}
```
`track` is like a roll number. It helps Angular tell the cards apart.

## 5. Services: why the Subscribe button "remembers"

In React, the `subscribed` value lived in `App.jsx` and was **passed down** page by page.
In Angular, it lives in **`VideoService`**. The Channel page and the Watch page both **ask for the same service**,
like two students asking the same office. Subscribe on one page, and the other page knows too.

## 6. Pipes: formatting without changing the data

```html
{{ 250001 | number }}                 →  2,50,001
{{ '2024-03-12' | date: 'd MMMM y' }} →  12 March 2024
{{ 'guntur' | uppercase }}            →  GUNTUR
{{ '1.2M' | views | number }}         →  12,00,000   (two pipes in a row)
```

## 7. Forms: two styles

- **Template-driven** (Comments box): the rules are in the HTML, like `required`. Good for small forms.
- **Reactive** (Upload page): the whole form is built in TypeScript. Good for big forms with many rules.
  It can even **add new boxes** while you use it (the "+ Add chapter" button).

## 8. Login (authentication)

1. Click **Studio** while logged out → the **guard** stops you and sends you to **Login**.
2. Enter any email and the password **`rtube123`**.
3. You go back to Studio. The header now says "Hi, your-name".

⚠️ Our login is pretend. A real site checks the password **on the server**. Never trust only the browser.

## 9. Our own directives (superpower stickers)

| Sticker | Superpower | Try it |
|---|---|---|
| `appHighlight` | colours an element when the mouse is on it | Studio table rows |
| `appTooltip` | shows a small black bubble with help text | Share button, video cards |
| `appReadTime` | **counts the words** and shows "2 min read" | Articles page |
| `appScrollTo` | **smoothly scrolls** down to a part of the page | "Jump to comments", Articles list |
| `appInteractiveCard` | puts Highlight + Tooltip on together with ONE sticker | every video card |
| `*appIfLoggedIn` | shows something only when you are logged in | "Login" / "Logout" in the header |

## 10. Animations

- New comments **slide in**.
- Removed chapter boxes **fade out** before they disappear.
- A wrong password makes the error **shake**.
- Pages **cross-fade** when you change pages.

## 11. Tests

```bash
npm test
```
56 small robots check the app: "does 1.2M become 12,00,000?", "does the like button add one?", "does the
guard send me to login?". Change some code by mistake and a robot turns **red**. Fix it and it turns **green**.

## 12. Commands to remember

```bash
npm install              # once, after downloading the project
npm start                # run → http://localhost:4200
npm test                 # run the tests
ng g c components/name   # make a new component
ng g d directives/name   # make a new directive
ng g p pipes/name        # make a new pipe
ng g s services/name     # make a new service
```
