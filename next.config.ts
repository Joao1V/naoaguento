import { withSentryConfig } from '@sentry/nextjs';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
   reactStrictMode: false,
   productionBrowserSourceMaps: true,
   compiler: {
      removeConsole: false,
   },
   // Adicione estas configurações para debug
   logging: {
      fetches: {
         fullUrl: true,
      },
   },
   experimental: {
      optimizeCss: true,
      cssChunking: 'strict',
   },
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
   sassOptions: {
      silenceDeprecations: [
         'legacy-js-api',
         'mixed-decls',
         'color-functions',
         'global-builtin',
         'import',
      ],
      quietDeps: true,
   },
};

export default withSentryConfig(nextConfig, {
   org: 'bluetrix',
   project: 'episcan-web',
   silent: !process.env.CI,
   widenClientFileUpload: true,
   tunnelRoute: '/monitoring',
   disableLogger: true,
   automaticVercelMonitors: true,
});
