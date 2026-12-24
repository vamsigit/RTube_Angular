import { Pipe, PipeTransform } from '@angular/core';

// A pipe WITH A PARAMETER:   {{ 9800 | compactNumber }}          -> "9.8K"
//                            {{ 9800 | compactNumber:'long' }}   -> "9.8 thousand"
@Pipe({
  name: 'compactNumber',
})
export class CompactNumberPipe implements PipeTransform {
  transform(value: number | null | undefined, display: 'short' | 'long' = 'short'): string {
    if (value === null || value === undefined) return '';
    return new Intl.NumberFormat('en', {
      notation: 'compact',
      compactDisplay: display,
      maximumFractionDigits: 1,
    }).format(value);
  }
}
