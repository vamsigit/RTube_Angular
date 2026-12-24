import { Component, computed, input, model } from '@angular/core';

// =========================================================
// CUSTOM TWO-WAY BINDING with model().
//   The parent writes:  <app-category-filter [categories]="list" [(selected)]="category" />
//   - [selected]       parent -> child  (which chip is active)
//   - (selectedChange) child -> parent  (the user clicked a chip)
//   [( )] does both. model() creates the input AND the matching output for us.
// React has no two-way binding: you pass  value={category}  AND  onChange={setCategory}.
// =========================================================
@Component({
  selector: 'app-category-filter',
  templateUrl: './category-filter.html',
  styleUrl: './category-filter.css',
})
export class CategoryFilter {
  readonly categories = input.required<string[]>();
  readonly selected = model<string>('All'); // a writable signal shared with the parent
  protected readonly options = computed(() => ['All', ...this.categories()]);

  choose(category: string): void {
    this.selected.set(category); // also tells the parent
  }
}
