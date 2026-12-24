import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Login } from './login';
import { AuthService, DEMO_PASSWORD } from '../../services/auth';

describe('Login', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('validates the email format', () => {
    const login = TestBed.createComponent(Login).componentInstance;
    login.form.controls.email.setValue('not-an-email');
    expect(login.form.controls.email.hasError('email')).toBe(true);
  });

  it('shows an error for a wrong password', async () => {
    const fixture = TestBed.createComponent(Login);
    fixture.componentInstance.form.setValue({ email: 'a@b.com', password: 'wrong-one' });
    fixture.componentInstance.submit();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Wrong email or password');
  });

  it('logs in and goes back to returnUrl', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(Login);
    fixture.componentRef.setInput('returnUrl', '/studio');
    fixture.componentInstance.form.setValue({ email: 'a@b.com', password: DEMO_PASSWORD });
    fixture.componentInstance.submit();

    expect(TestBed.inject(AuthService).isLoggedIn()).toBe(true);
    expect(navigate).toHaveBeenCalledWith('/studio');
  });
});
