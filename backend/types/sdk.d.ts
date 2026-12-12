declare module 'sdk' {
  import { Database } from 'sdk/db';

  export interface SendMessageParams {
    chat_id: number | string;
    text: string;
  }

  export interface TelegramApi {
    sendMessage(params: SendMessageParams): Promise<unknown>;
  }

  export const api: TelegramApi;
  export const db: Database;
}
