/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_NAME: string;
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_TIMEOUT: string;
  readonly VITE_PORT: string;
  readonly VITE_DEFAULT_LANG: 'uz' | 'ru' | 'en';
  readonly VITE_DEFAULT_THEME: 'light' | 'dark';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
