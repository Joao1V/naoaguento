import { isServer } from '../utils/constants';
import { getServerToken } from './server-token';

type Token = unknown;

let access: Token = null;

export const getToken = async (): Promise<Token> => {
   if (isServer) {
      const token = await getServerToken();
      if (token) return token;
      return null;
   }

   if (access) return access;

   return null;
};

export const saveToken = (token: Token) => {
   if (access === null) access = token;
};
