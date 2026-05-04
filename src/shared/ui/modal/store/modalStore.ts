import { create } from "zustand";
import { devtools } from "zustand/middleware";

type ModalState = {
  showModal: boolean;
  setShowModal: (showModal: boolean) => void;
};

export const useModalStore = create<ModalState>()(
  devtools(
    (set) => ({
      showModal: false,

      setShowModal: (showModal) =>
        set({ showModal }, false, "modal/setShowModal"),
    }),

    { name: "modalStore" },
  ),
);
