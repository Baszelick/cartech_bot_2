import { AppError } from './app.error.js';
// @ts-ignore
import { EndpointError } from 'sdk';
export function handleEndpointError(error) {
    if (error instanceof AppError) {
        throw new EndpointError(error.message, {
            code: error.code,
        });
    }
    throw error;
}
