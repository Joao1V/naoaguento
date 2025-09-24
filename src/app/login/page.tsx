'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import md5 from 'md5';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { saveToken } from '@/lib/api/utils/token';
import { apiNext } from '@/lib/api-next';
import { OrganizationService } from '@/services/organization';
import { MonitoredCompanyService } from '@/services/organization/monitored-company';

const LoginSchema = z.object({
   login: z.string().min(1, 'Informe o login.'),
   password: z.string().min(1, 'Informe a senha.'),
});

type LoginFormValues = z.infer<typeof LoginSchema>;

export default function LoginPage() {
   const [genericError, setGenericError] = useState<string | null>(null);
   const searchParams = useSearchParams();
   const router = useRouter();
   const { data: session, status } = useSession();
   const [isLoading, setIsLoading] = useState(false);
   const callbackUrl = searchParams.get('callbackUrl') || '/painel';

   const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
   } = useForm<LoginFormValues>({
      resolver: zodResolver(LoginSchema),
      defaultValues: { login: 'admin@semalo.com', password: '1q2w3e4r' },
      mode: 'onSubmit',
      reValidateMode: 'onChange',
   });

   const onSubmit = handleSubmit(async (data) => {
      setGenericError(null);
      setIsLoading(true);

      const hashedPassword = md5(data.password);
      const login = data.login;
      const payload = { login, password: hashedPassword };

      const res = await signIn('credentials', {
         ...payload,
         redirect: false,
         callbackUrl,
      });

      if (res?.ok) {
      } else {
         setGenericError('Credenciais inválidas. Tente novamente.');
      }
   });

   const afterLogin = async () => {
      try {
         const [org, monitoredCompanyPaginated] = await Promise.all([
            OrganizationService.get(),
            MonitoredCompanyService.get(),
         ]);

         const hasOrg = (org?.data?.length || 0) > 0;
         const hasCompany = (monitoredCompanyPaginated?.data?.length || 0) > 0;

         setIsLoading(false);
         if (!hasOrg) {
            router.replace('/painel/criar/organizacao');
            return;
         }

         if (!hasCompany) {
            router.replace('/painel/criar/empresa');
            return;
         }

         const identifier = monitoredCompanyPaginated?.data?.[0]?.identifier;

         if (identifier) {
            // Save last accessed monitored company in httpOnly cookie via API route
            try {
               await apiNext.post('/session/company', { identifier });
            } catch (e) {
               // ignore cookie errors
            }
            router.replace(`/painel/${identifier}/dashboard`);
            return;
         }
         const redirectUrl = callbackUrl || '/painel';

         router.replace(redirectUrl);
      } catch (e) {
         // If something goes wrong, at least go to painel root
         router.replace(callbackUrl || `/painel`);
      }
   };

   useEffect(() => {
      if (status === 'authenticated') {
         saveToken(session?.token);
         afterLogin();
      }
   }, [status]);
   return (
      <div style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', padding: 16 }}>
         <form onSubmit={onSubmit} style={{ width: 320, display: 'grid', gap: 12 }}>
            <h1 style={{ marginBottom: 8 }}>Entrar</h1>
            <label style={{ display: 'grid', gap: 4 }}>
               <span>Login</span>

               <input
                  type="text"
                  placeholder="Seu login"
                  {...register('login')}
                  style={{ padding: 8, border: '1px solid #ccc', borderRadius: 6 }}
                  aria-invalid={!!errors.login}
                  aria-describedby={errors.login ? 'login-error' : undefined}
               />
               {errors.login && (
                  <span id="login-error" style={{ color: '#c00', fontSize: 12 }}>
                     {errors.login.message}
                  </span>
               )}
            </label>
            <label style={{ display: 'grid', gap: 4 }}>
               <span>Senha</span>
               <input
                  type="password"
                  placeholder="Sua senha"
                  {...register('password')}
                  style={{ padding: 8, border: '1px solid #ccc', borderRadius: 6 }}
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? 'password-error' : undefined}
               />
               {errors.password && (
                  <span id="password-error" style={{ color: '#c00', fontSize: 12 }}>
                     {errors.password.message}
                  </span>
               )}
            </label>
            {genericError && <div style={{ color: '#c00', fontSize: 14 }}>{genericError}</div>}
            <button
               type="submit"
               disabled={isSubmitting || isLoading}
               className={'btn btn-primary'}
            >
               {isSubmitting || isLoading ? 'Entrando...' : 'Entrar'}
            </button>
         </form>
      </div>
   );
}
