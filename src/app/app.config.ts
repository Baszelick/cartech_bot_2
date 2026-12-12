import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { MockUsersService } from './features/users/services/mock-users.service';
import { USERS_API } from './features/users/services/users-api';
import { AuthService } from './core/auth/auth.service';
import { TelegramService } from './core/telegram/telegram.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {
      provide: USERS_API,
      useExisting: MockUsersService,
    },
    provideAppInitializer(() => {
      const authService = inject(AuthService);
      const telegram = inject(TelegramService);
      telegram.init()
      return authService.loadProfile()
    }),
  ],
};
