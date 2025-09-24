// Shared constants for Next.js API routes and related middleware/pages

export const COOKIE_NAME_LAST_MONITORED_COMPANY = 'last_monitored_company_identifier';

export const COOKIE_MAX_AGE_30_DAYS = 60 * 60 * 24 * 30; // seconds

export const NEXTAUTH_PREFIX_COOKIE_NAME = 'episcan';

const SESSION_MAX_AGE_DAYS = 1;
export const SESSION_MAX_AGE = 60 * 60 * 24 * SESSION_MAX_AGE_DAYS;
