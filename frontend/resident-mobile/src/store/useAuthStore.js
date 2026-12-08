import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

const AUTH_STORAGE_KEY = 'myward_auth_session';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  staySignedIn: false,
  isHydrated: false,

  hydrateAuth: async () => {
    try {
      const raw = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.user && parsed?.token) {
          set({
            user: parsed.user,
            token: parsed.token,
            staySignedIn: true,
            isHydrated: true,
          });
          return;
        }
      }
    } catch {
      // Ignore corrupt storage
    }
    set({ isHydrated: true });
  },

  setSession: async ({ user, token, staySignedIn = false }) => {
    set({ user, token, staySignedIn });
    try {
      if (staySignedIn) {
        await AsyncStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({ user, token })
        );
      } else {
        await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  },

  logout: async () => {
    set({ user: null, token: null, staySignedIn: false });
    try {
      await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  },
}));
