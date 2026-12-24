import { Service, computed, signal } from '@angular/core';
import { User } from '../data/models';

// =========================================================
// AUTHENTICATION = "who is using the app?"
//
// A real app sends the email and password to a server (HttpClient.post),
// the server checks them and returns a TOKEN. Our class has no backend yet,
// so this service FAKES the server: any email + the demo password works.
// Everything else (the service, the guard, the login form, showing and
// hiding menu items) is exactly how a real Angular app does it.
//
// NEVER do this in production: passwords are checked on the SERVER.
// =========================================================
export const DEMO_PASSWORD = 'rtube123';
const STORAGE_KEY = 'rtube-user';

@Service()
export class AuthService {
  private readonly _user = signal<User | null>(this.loadUser());
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);

  /** Returns true when the login worked. */
  login(email: string, password: string): boolean {
    if (password !== DEMO_PASSWORD) {
      return false;
    }
    // "priya.ece@college.edu" -> "priya.ece"
    const user: User = { email, name: email.split('@')[0] };
    this._user.set(user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user)); // survive a refresh
    return true;
  }

  logout(): void {
    this._user.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  private loadUser(): User | null {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as User) : null;
  }
}
