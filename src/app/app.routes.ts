import { Routes } from '@angular/router';
import { SITE_NAME } from './config';
import { authGuard } from './guards/auth-guard';
import { Home } from './pages/home/home';
import { Table } from './pages/table/table';
import { Watch } from './pages/watch/watch';
import { Channel } from './pages/channel/channel';
import { Articles } from './pages/articles/articles';
import { Login } from './pages/login/login';
import { NotFound } from './pages/not-found/not-found';

// =========================================================
// ROUTES replace the 5 separate .html files (same as React's <Routes>).
//
//   index.html          ->  ''                 Home
//   table-videos.html   ->  'table-videos'     Table
//   watch.html          ->  'watch/:videoId'   Watch (one page, every video)
//   channel.html        ->  'channel'
//   upload.html         ->  'upload'           (now needs a login: canActivate)
//   analytics.html      ->  'studio'           (was a broken link; needs a login)
//   NEW                 ->  'articles', 'login'
//
// `title` sets the browser tab title (React 19 used a <title> tag in JSX).
// loadComponent = LAZY LOADING: the code for Upload and Studio is downloaded
// only when someone opens those pages, so the first page loads faster.
// =========================================================
export const routes: Routes = [
  { path: '', component: Home, title: `${SITE_NAME} | Home` },
  { path: 'table-videos', component: Table, title: `${SITE_NAME} | Table Videos` },
  { path: 'watch/:videoId', component: Watch }, // Watch sets its own title (the video name)
  { path: 'channel', component: Channel, title: `CodeCampus | ${SITE_NAME}` },
  { path: 'articles', component: Articles, title: `Articles | ${SITE_NAME}` },
  {
    path: 'upload',
    loadComponent: () => import('./pages/upload/upload').then((m) => m.Upload),
    canActivate: [authGuard],
    title: `Upload | ${SITE_NAME}`,
  },
  {
    path: 'studio',
    loadComponent: () => import('./pages/studio/studio').then((m) => m.Studio),
    canActivate: [authGuard],
    title: `Studio | ${SITE_NAME}`,
  },
  { path: 'login', component: Login, title: `Login | ${SITE_NAME}` },
  { path: '**', component: NotFound, title: `Not found | ${SITE_NAME}` }, // React: path="*"
];
