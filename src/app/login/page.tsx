'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import md5 from 'md5';
import { useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const LoginSchema = z.object({
   login: z.string().min(1, 'Informe o login.'),
   password: z.string().min(1, 'Informe a senha.'),
});

type LoginFormValues = z.infer<typeof LoginSchema>;

export default function LoginPage() {
   const [genericError, setGenericError] = useState<string | null>(null);
   const searchParams = useSearchParams();

   const callbackUrl = searchParams.get('callbackUrl') || '/painel/dashboard';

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

      const hashedPassword = md5(data.password);
      const login = data.login;
      const payload = { login, password: hashedPassword };

      const res = await signIn('credentials', {
         ...payload,
         redirect: false,
         callbackUrl,
      });

      if (res?.ok) {
         window.location.href = res.url || callbackUrl;
      } else {
         setGenericError('Credenciais inválidas. Tente novamente.');
      }
   });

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
               disabled={isSubmitting}
               style={{ padding: 10, borderRadius: 8, background: '#111', color: '#fff' }}
            >
               {isSubmitting ? 'Entrando...' : 'Entrar'}
            </button>
         </form>
      </div>
   );
}
