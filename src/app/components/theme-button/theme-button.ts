import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme';

// OLD: <button id="themeBtn" onclick="toggleTheme()"> + btn.innerHTML = "..."
// React: const { dark, toggleTheme } = useTheme();   (Context)
// Angular: inject the service. INLINE template: small components can keep
//   the HTML right here instead of a separate .html file.
@Component({
  selector: 'app-theme-button',
  template: `
    <button type="button" class="theme-btn" (click)="theme.toggle()">
      {{ theme.dark() ? '☀️ Light' : '🌙 Dark' }}
    </button>
  `,
})
export class ThemeButton {
  protected readonly theme = inject(ThemeService);
}
