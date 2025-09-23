export const ENVIRONMENT = process.env.NEXT_PUBLIC_ENVIRONMENT;

export const IS_PRODUCTION = ENVIRONMENT === 'production';

export const IS_STAGING = ENVIRONMENT === 'staging';

export const IS_DEV = ENVIRONMENT === 'development';

export const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN;

export const SENTRY_ENABLED = process.env.NEXT_PUBLIC_SENTRY_ENABLED === 'true';

export const PREFIX_COOKIE_NAME = 'episcan';

const SESSION_MAX_AGE_DAYS = 1;
export const SESSION_MAX_AGE = 60 * 60 * 24 * SESSION_MAX_AGE_DAYS;

// #API URL
export const API_BASE_URL_MAIN = process.env.NEXT_PUBLIC_API_BASE_URL_MAIN;
