import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { CommentItem } from "../../detailPost/interface/CommentItem";

type CurrentCommentStateType = {
  currentComment: CommentItem | null;
  setCurrentComment: (currentCommentId: CommentItem | null) => void;
};

export const useCurrentCommentStore = create<CurrentCommentStateType>()(
  devtools(
    (set) => ({
      currentComment: null,

      setCurrentComment: (currentComment) =>
        set({ currentComment }, false, "currentComment/setCurrentComment"),
    }),
    {
      name: "authSession-storage",
    },
  ),
);
