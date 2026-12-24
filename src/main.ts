import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// React:   createRoot(document.getElementById("root")).render(<App />);
// Angular: start the App component with the providers in app.config.ts.
// (The CSS is listed in angular.json "styles", not imported here.)
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
