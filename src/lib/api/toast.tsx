import type { ReactNode } from 'react';
import { type ToastOptions, toast } from 'react-toastify';

// import { KTIcon } from '@/libs/KTIcon';
const errorOptions: ToastOptions = {
   type: 'error',
   autoClose: 5000,
   toastId: 2,
   hideProgressBar: false,
   closeOnClick: true,
   draggable: true,
   // icon: () => <KTIcon name={'disconnect'} className={'text-white fs-2'} />,
   className: 'text-white',
   style: { fontSize: '1rem', background: '#dc3545', color: '#fff' },
   progressClassName: 'bg-white',

   position: 'bottom-right',
};

export const toastPromise = <T = any>(
   promise: Promise<T>,
   messages?: {
      pending?: string;
      success?: string | ((data: T) => ReactNode);
      error?: string | ((err: any) => ReactNode);
   },
   // customOptions?: {
   //    success?: ToastOptions;
   //    error?: ToastOptions;
   //    pending?: ToastOptions;
   // },
) => {
   return toast.promise<T>(
      promise,
      {
         pending: {
            render: messages?.pending || 'Carregando...',
         },
         success: {
            render: (res) => {
               const response: any = res.data || res;
               if (typeof messages?.success === 'function') return messages.success(response);
               return messages?.success || response?.data?.message || 'Sucesso!';
            },
            autoClose: 3000,
            isLoading: false,
            hideProgressBar: false,
            draggable: true,
            style: { fontSize: '1rem' },
         },
         error: {
            render: (err: any) => {
               const response = err?.data?.response?.data || err?.response?.data;
               if (typeof messages?.error === 'function') return messages.error(response);
               return messages?.error || response?.message || 'Algo deu errado!';
            },
            ...errorOptions,
         },
      },
      {
         toastId: 'promise_toast',
      },
   );
};
