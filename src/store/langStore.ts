import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import i18n from '@/i18n';
import { STORAGE_KEYS } from '@/constants';
import { env } from '@/config/env';

export type AppLang = 'uz' | 'ru' | 'en';

interface LangState {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
}

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: env.defaultLang,
      setLang: (lang) => {
        i18n.changeLanguage(lang);
        set({ lang });
      },
    }),
    { name: STORAGE_KEYS.LANG },
  ),
);
