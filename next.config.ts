import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
   async redirects() {
      return [
         {
            source: '/',
            destination: '/login',
            permanent: false, // ou true se for um redirecionamento permanente
         },
      ];
   },
   reactStrictMode: false,
   images: {
      unoptimized: true,
      remotePatterns: [
         {
            protocol: 'https',
            hostname: 'robotiza-ai.s3.amazonaws.com',
            pathname: '/**',
         },
         {
            protocol: 'https',
            hostname: 'epirecog.s3.sa-east-1.amazonaws.com',
            pathname: '/**',
         },
      ],
   },
};

export default nextConfig;
