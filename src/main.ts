import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { App } from './app/app';
import { routes } from './app/app.routes';
import { ApiKeyInterceptor } from './app/services/api-key.interceptor';

bootstrapApplication(App, {
    providers: [
        provideRouter(routes),
        provideHttpClient(
            withInterceptors([ApiKeyInterceptor])
        )
    ]
}).catch(err => console.error(err));
