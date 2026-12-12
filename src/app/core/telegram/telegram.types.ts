export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
}

export interface TelegramInitData {
  user?: TelegramUser;
}

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: TelegramInitData;
  Serverless?: TelegramServerless;
  ready(): void;
  expand(): void;
  close(): void;
}

export interface Telegram {
  WebApp: TelegramWebApp;
}

export interface TelegramServerless {
  call<T>(
    name: string,
    input: unknown,
    callback: (error: unknown, result: T) => void
  ): void;
}

declare global {
  interface Window {
    Telegram?: Telegram
  }
}
