export const env = {
  appName: import.meta.env.VITE_APP_NAME ?? 'Admin Panel',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  apiTimeout: Number(import.meta.env.VITE_API_TIMEOUT ?? 15000),
  defaultLang: (import.meta.env.VITE_DEFAULT_LANG ?? 'uz') as 'uz' | 'ru' | 'en',
  defaultTheme: (import.meta.env.VITE_DEFAULT_THEME ?? 'light') as 'light' | 'dark',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
} as const;
