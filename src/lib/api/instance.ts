import axios, { type AxiosError } from 'axios';
import { API_BASE_URL_MAIN } from '@/constants/env';
import { toastPromise } from './toast';
import type { ApiPromise, ErrorResponse, Options, RequestParams } from './types';
import { API_HEADER_MAIN, isClient } from './utils/constants';
import { getToken } from './utils/token';

const instance = axios.create({
   baseURL: API_BASE_URL_MAIN,
   headers: API_HEADER_MAIN,
});

instance.interceptors.request.use(async (config) => {
   const isFormData = config.data instanceof FormData;

   if (isFormData) {
      config.headers['Content-Type'] = 'multipart/form-data';
   }

   const token = await getToken();
   if (token) {
      config.headers['userToken'] = token;
   }

   return config;
});

const request = async <TResponse, T>(configs: RequestParams<T>): Promise<TResponse | any> => {
   const { method, url, params, data, options = null } = configs;
   const call = async () =>
      instance.request({
         method,
         url,
         data,
         params,
         options,
      });

   const showToast = method.toLowerCase() !== 'get' && isClient && !options?.isDisableToast;

   try {
      const response = showToast
         ? await toastPromise<TResponse | any>(call(), {
              pending: 'Enviando...',
           })
         : await call();
      return response?.data;
   } catch (error) {
      const err = error as AxiosError<ErrorResponse>;

      if (err.response?.data?.validator) {
         // err.response.data.formattedErrors = formatValidatorErrors(err?.response.data);
         // console.log('err.response.data.formattedErrors', err.response.data.formattedErrors);
         // console.log('err?.response.data', err?.response.data);
      }

      throw err;
   }
};

const get = async <TResponse = any, TParams extends Record<string, any> | null = any>(
   url: string,
   params?: TParams,
   options?: Options,
): ApiPromise<TResponse> => {
   return request<TResponse, TParams>({ method: 'GET', url, params, options });
};

const post = async <TResponse = any, TData extends Record<string, any> | null = any>(
   url: string,
   data: TData,
   options?: Options,
): ApiPromise<TResponse> => {
   return request<TResponse, TData>({ method: 'POST', url, data, options });
};

const put = async <TResponse, TData extends Record<string, any> = any>(
   url: string,
   data: TData,
   options?: Options,
): ApiPromise<TResponse> => {
   return request<TResponse, TData>({ method: 'PUT', url, data, options });
};

const del = async <TResponse, TData = null>(
   url: string,
   data: TData,
   options?: Options,
): ApiPromise<TResponse> => {
   return request<TResponse, TData>({ method: 'DELETE', url, data, options });
};

const api = { get, post, put, delete: del };
export default api;
