export const isServer = typeof window === 'undefined';
export const isClient = typeof window !== 'undefined';

export const API_HEADER_MAIN = {
   Accept: 'application/json',
   'Content-Type': 'application/json',
   'X-App-Package': 'com.ipsi.web',
   'X-Client-Device': 'web',
   'X-Version-Name': '2.0.0',
} as const;
