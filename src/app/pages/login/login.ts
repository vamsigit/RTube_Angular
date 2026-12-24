import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, DEMO_PASSWORD } from '../../services/auth';

// =========================================================
// TOPIC: AUTHENTICATION (the login page)
// 1. A reactive form collects email + password.
// 2. AuthService.login() checks them (a real app asks the server).
// 3. On success we go back to the page the guard stopped us from opening
//    (?returnUrl=/upload), filled into the returnUrl input by the router.
// =========================================================
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** From the address: /login?returnUrl=/studio */
  readonly returnUrl = input<string>();

  protected readonly demoPassword = DEMO_PASSWORD;
  protected readonly error = signal('');
  protected readonly showPassword = signal(false);

  readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, password } = this.form.getRawValue();
    if (this.auth.login(email, password)) {
      this.router.navigateByUrl(this.returnUrl() || '/');
    } else {
      this.error.set('Wrong email or password.');
    }
  }
}
