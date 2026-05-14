export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  AUTH_USER: 'auth_user',
  THEME: 'app_theme',
  LANG: 'app_lang',
} as const;

export const QUERY_KEYS = {
  users: 'users',
  user: 'user',
} as const;

export const PAGE_SIZE_OPTIONS = ['10', '20', '50', '100'];
export const DEFAULT_PAGE_SIZE = 10;
