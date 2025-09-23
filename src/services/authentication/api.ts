import api from 'api';
import type { User } from 'next-auth';

type Credentials = {
   login: string;
   password: string;
};

const company = process.env.NEXT_PUBLIC_COMPANY_IDENTIFIER;

export class AuthenticationService {
   static async login(credentials: Credentials) {
      return await api.post<User, Credentials>(
         `/access/${company}/auth`,
         { login: credentials.login, password: credentials.password },
         { isDisableToast: true },
      );
   }

   static async me() {
      return await api.get<User>(`/me`);
   }
}
