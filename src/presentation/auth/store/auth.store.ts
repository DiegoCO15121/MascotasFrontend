import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type AuthState = {
  userEmail: string | null;
  setUserEmail: (userEmail: string) => void;
  clearUserEmail: () => void;
};

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        userEmail: null,

        setUserEmail: (userEmail) => {
          set({ userEmail: userEmail.toLocaleLowerCase() }, false, "auth/setUserEmail");
        },

        clearUserEmail: () => {
          set({ userEmail: null }, false, "auth/clearUserEmail");
        },
      }),
      {
        name: "auth-storage",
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
      }
    ),
    { name: "AuthStore" }
  )
);