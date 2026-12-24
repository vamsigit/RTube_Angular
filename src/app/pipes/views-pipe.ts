import { Pipe, PipeTransform } from '@angular/core';

// =========================================================
// A PIPE transforms a value FOR DISPLAY, right inside the template:
//     {{ video.views | views | number }}      "1.2M" -> 1200000 -> "12,00,000"
//
// React: StudioPage had a helper function parseViews() and called it
// by hand:  {parseViews(v.views).toLocaleString("en-IN")}
// Angular: the same function becomes a reusable pipe.
//
// Pipes are PURE by default: Angular runs transform() again only when the
// input value changes, so they are cheap to use in long lists.
// =========================================================
@Pipe({
  name: 'views',
})
export class ViewsPipe implements PipeTransform {
  transform(value: string | null | undefined): number {
    if (!value) return 0;
    const number = parseFloat(value);
    if (value.endsWith('M')) return number * 1_000_000;
    if (value.endsWith('K')) return number * 1_000;
    return number || 0;
  }
}
