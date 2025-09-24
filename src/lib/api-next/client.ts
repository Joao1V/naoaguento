import axios, { isAxiosError } from 'axios';
import type {
   InferBody,
   InferResponse,
   NextApiBodies,
   NextApiClientOptions,
   NextApiMethod,
   NextApiRequestKey,
   NextApiRoute,
} from './routes';

// Local Axios instance for Next API with interceptors
const nextApiAxios = axios.create();

// Interceptor: ensure all requests go to /api prefix automatically
nextApiAxios.interceptors.request.use((config) => {
   const url = config.url;
   if (typeof url === 'string') {
      if (!url.startsWith('/api/')) {
         // Accept both 'path' and '/path'
         const normalized = url.startsWith('/') ? url : `/${url}`;
         config.url = `/api${normalized}`;
      }
   }
   return config;
});

export async function nextApiRequest<M extends NextApiMethod, P extends NextApiRoute>(
   method: M,
   path: P,
   body?: InferBody<M, P>,
   opts: NextApiClientOptions = {},
): Promise<InferResponse<M, P>> {
   const { baseUrl, headers, throwOnHttpError = true } = opts;

   try {
      const res = await nextApiAxios.request<InferResponse<M, P>>({
         baseURL: baseUrl,
         url: path,
         method,
         withCredentials: true,
         headers: {
            'Content-Type': 'application/json',
            ...(headers || {}),
         },
         data:
            method !== 'GET' && body !== undefined
               ? (body as NextApiBodies[NextApiRequestKey<M, P>])
               : undefined,
      });

      return res.data as InferResponse<M, P>;
   } catch (error) {
      if (isAxiosError(error) && error.response) {
         if (throwOnHttpError) {
            const err = new Error(`Next API ${method} ${path} failed: ${error.response.status}`);
            // @ts-ignore attach response body for debugging
            err.cause = error.response.data;
            throw err;
         }
         // Return the error response body when not throwing on HTTP error
         return error.response.data as InferResponse<M, P>;
      }
      throw error as any;
   }
}

export type NextApiClient = {
   get: <P extends NextApiRoute>(
      path: P,
      opts?: NextApiClientOptions,
   ) => Promise<InferResponse<'GET', P>>;
   post: <P extends NextApiRoute>(
      path: P,
      body: InferBody<'POST', P>,
      opts?: NextApiClientOptions,
   ) => Promise<InferResponse<'POST', P>>;
   del: <P extends NextApiRoute>(
      path: P,
      opts?: NextApiClientOptions,
   ) => Promise<InferResponse<'DELETE', P>>;
   request: typeof nextApiRequest;
};

export function createNextApiClient(defaults: NextApiClientOptions = {}): NextApiClient {
   return {
      async get(path, opts) {
         return nextApiRequest('GET', path, undefined, { ...defaults, ...(opts || {}) });
      },
      async post(path, body, opts) {
         return nextApiRequest('POST', path, body as any, { ...defaults, ...(opts || {}) });
      },
      async del(path, opts) {
         return nextApiRequest('DELETE', path, undefined as any, {
            ...defaults,
            ...(opts || {}),
         });
      },
      request: nextApiRequest,
   } as NextApiClient;
}
