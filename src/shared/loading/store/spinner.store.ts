import { create } from "zustand";
import { devtools } from "zustand/middleware";

type SpinnerState = {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
};

export const useSpinnerStore = create<SpinnerState>()(
  devtools(
    (set) => ({
      isLoading: false,

      setIsLoading: (isLoading) => {
        set({ isLoading }, false, "spinner/setLoading");
      },
    }),
    { name: "spinner-storage" },
  ),
);
