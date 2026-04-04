import { create } from "zustand";
import { devtools } from "zustand/middleware";

type AuthState = {
  userEmail: string | null;
  setUserEmail: (userEmail: string) => void;
};

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      userEmail: null,

      setUserEmail: (userEmail) => {
        set({ userEmail }, false, "auth/setUserEmail");
      },
    }),
    { name: "AuthStore", store: "useAuthStore" },
  ),
);
