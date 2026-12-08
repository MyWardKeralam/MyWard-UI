import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { TRANSLATIONS } from '../i18n/translations';

const LANGUAGE_STORAGE_KEY = 'myward_language';

export const useLanguageStore = create((set, get) => ({
  language: 'en',
  isLoaded: false,

  hydrateLanguage: async () => {
    try {
      const saved = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'en' || saved === 'ml') {
        set({ language: saved, isLoaded: true });
        return;
      }
    } catch {
      // Ignore storage read errors and fall back to default English
    }
    set({ isLoaded: true });
  },

  setLanguage: async (lang) => {
    const next = lang === 'ml' ? 'ml' : 'en';
    set({ language: next });
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  },

  toggleLanguage: async () => {
    const next = get().language === 'en' ? 'ml' : 'en';
    await get().setLanguage(next);
  },

  getStrings: () => TRANSLATIONS[get().language] || TRANSLATIONS.en,
}));
