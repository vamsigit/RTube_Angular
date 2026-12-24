import { Component, computed, inject, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Comment } from '../../data/models';
import { AuthService } from '../../services/auth';

// =========================================================
// TOPIC: (template-driven) FORMS + TWO-WAY DATA BINDING
//
// React "controlled input":
//   const [text, setText] = useState("");
//   <input value={text} onChange={(e) => setText(e.target.value)} />
// Angular two-way binding does BOTH directions in one line:
//   <input [(ngModel)]="text" />         ("banana in a box"  [( )] )
//
// Child -> parent communication:
//   React:   onAdd prop (a function from the parent)
//   Angular: an OUTPUT. The parent listens with (added)="..."
// =========================================================
@Component({
  selector: 'app-comments',
  imports: [FormsModule],
  templateUrl: './comments.html',
})
export class Comments {
  private readonly auth = inject(AuthService);

  readonly comments = input.required<Comment[]>();
  readonly added = output<Comment>();

  protected text = ''; // a plain property is enough for ngModel
  protected readonly count = computed(() => this.comments().length);

  submit(form: NgForm): void {
    const text = this.text.trim();
    if (form.invalid || text === '') return;
    this.added.emit({ user: this.auth.user()?.name ?? 'You', age: 'just now', text });
    form.resetForm(); // clears the box AND the validation state
  }
}
