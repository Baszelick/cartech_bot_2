import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TelegramService {
  readonly #webApp = window.Telegram?.WebApp;

  isAvailable(): boolean {
    return !!this.#webApp?.initData;
  }

  isServerlessAvailable(): boolean {
    return typeof this.#webApp?.Serverless?.call === 'function';
  }

  init(): void {
    this.#webApp?.ready();
    this.#webApp?.expand();
  }

  close(): void {
    this.#webApp?.close();
  }

  call<T>(name: string, input: unknown = {}): Promise<T> {
    const serverless = this.#webApp?.Serverless;

    if (typeof serverless?.call !== 'function') {
      return Promise.reject(new Error('Serverless unavailable'));
    }

    return new Promise<T>((resolve, reject) => {
      serverless.call<T>(name, input, (error, result) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(result);
      });
    });
  }
}
