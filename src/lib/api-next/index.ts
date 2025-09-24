export { createNextApiClient } from './client';
export type { NextApiClient } from './client';
export { nextApiRequest } from './client';
export type {
  NextApiRoute,
  NextApiMethod,
  NextApiClientOptions as NextApiOptions,
  InferResponse,
  InferBody,
} from './routes';
import { createNextApiClient } from './client';

// Default client using relative URLs (for client-side). On server, prefer createNextApiClient({ baseUrl }).
export const apiNext = createNextApiClient();
