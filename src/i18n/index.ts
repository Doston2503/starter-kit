import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { env } from '@/config/env';
import { STORAGE_KEYS } from '@/constants';
import { storage } from '@/utils/storage';
import uz from './locales/uz.json';
import ru from './locales/ru.json';
import en from './locales/en.json';

const persisted = storage.get<{ state?: { lang?: 'uz' | 'ru' | 'en' } }>(STORAGE_KEYS.LANG);
const initialLang = persisted?.state?.lang ?? env.defaultLang;

void i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: initialLang,
  fallbackLng: env.defaultLang,
  supportedLngs: ['uz', 'ru', 'en'],
  interpolation: { escapeValue: false },
});

export default i18n;
