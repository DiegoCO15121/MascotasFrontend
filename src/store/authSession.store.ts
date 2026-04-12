import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type AuthSessionState = {
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (isAuthenticated: boolean) => void;
  setLoading: (isLoading: boolean) => void;
};

export const useAuthSessionStore = create<AuthSessionState>()(
  devtools(
    persist(
      (set) => ({
        isAuthenticated: false,
        isLoading: true,

        setAuth: (isAuthenticated) =>
          set({ isAuthenticated }, false, "authSession/setAuth"),
        setLoading: (isLoading) =>
          set({ isLoading }, false, "authSession/setLoading"),
      }),
      {
        name: "authSession-storage",
        storage: {
          getItem: async (name) => {
            const value = await AsyncStorage.getItem(name);
            return value ? JSON.parse(value) : null;
          },

          setItem: async (name, value) => {
            await AsyncStorage.setItem(name, JSON.stringify(value));
          },

          removeItem: async (name) => {
            await AsyncStorage.removeItem(name);
          },
        },
      },
    ),
    {name: 'authSessionStore'}
  ),
);
