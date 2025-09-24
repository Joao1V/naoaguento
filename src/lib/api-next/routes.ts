/*
  Route and type declarations for internal Next.js API endpoints.
  Use routes without the '/api' prefix in TypeScript. The Axios client
  will automatically prefix '/api' at request time via an interceptor.
  Extend these unions when you add new API routes under /api.
*/

export type NextApiRoute = '/session/company';

export type NextApiMethod = 'GET' | 'POST' | 'DELETE';

// Standard success envelope
export type SuccessEnvelope<T> = { success: true; data: T; message?: string };

// Map each Method+Route to its response payload (without '/api' prefix)
export type NextApiResponses = {
  'GET /session/company': SuccessEnvelope<{ identifier: string | null }>;
  'POST /session/company': SuccessEnvelope<{ identifier: string }>;
  'DELETE /session/company': SuccessEnvelope<Record<string, never>>;
};

// Map each Method+Route to its request body payload (without '/api' prefix)
export type NextApiBodies = {
  'POST /session/company': { identifier: string };
  'DELETE /session/company': undefined;
  'GET /session/company': undefined;
};

export type NextApiRequestKey<M extends NextApiMethod, P extends NextApiRoute> = `${M} ${P}`;

export type InferResponse<M extends NextApiMethod, P extends NextApiRoute> = NextApiResponses[NextApiRequestKey<M, P>];
export type InferBody<M extends NextApiMethod, P extends NextApiRoute> = NextApiBodies[NextApiRequestKey<M, P>];

export type NextApiClientOptions = {
  baseUrl?: string;
  headers?: Record<string, string>;
  // When true, throws on non-2xx; otherwise resolves with potential error payload
  throwOnHttpError?: boolean;
};
