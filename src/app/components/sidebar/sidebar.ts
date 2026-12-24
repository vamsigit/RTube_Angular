import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// OLD: <aside class="sidebar"> existed only inside index.html.
// Now a component. app.html shows it on the Home page only.
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly links = [
    { path: '/', label: 'Home' },
    { path: '/', fragment: 'trending', label: 'Trending' },
    { path: '/table-videos', label: 'All videos' },
    { path: '/articles', label: 'Articles' },
    { path: '/channel', label: 'Subscriptions' },
    { path: '/upload', label: 'Upload' },
    { path: '/studio', label: 'Studio' },
  ];
}
