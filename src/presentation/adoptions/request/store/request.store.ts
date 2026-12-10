import { create } from "zustand";
import { devtools } from "zustand/middleware";

type requestProgressState = {
  progress: number;
  setProgress: (progress: number) => void;
};

export const useRequestProgress = create<requestProgressState>()(
  devtools(
    (set) => ({
      progress: 0,

      setProgress: (progress) =>
        set({ progress }, false, "modal/setProgress"),
    }),

    { name: "requestStore" },
  ),
);
