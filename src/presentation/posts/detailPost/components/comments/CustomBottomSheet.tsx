import React, { useCallback } from "react";
import {
  BottomSheet,
  BottomSheetBackdrop,
  BottomSheetDragIndicator,
  BottomSheetPortal,
  BottomSheetRef
} from "@/shared/ui/gluestack/bottomsheet";
import { useSendMessage } from "../../hooks/comments/useSendMessage";
import CommentsSection from "./CommentsSection";
import { useCurrentCommentStore } from "@/presentation/posts/shared/store/currentCommentStore";
import CommentFooter from "./CommentFooter";

type CustomBottomSheetProps = {
  bottomSheetRef: React.RefObject<BottomSheetRef | null>;
  postId: string;
};

export default function CustomBottomSheet({
  bottomSheetRef,
  postId,
}: CustomBottomSheetProps) {
  const { currentComment, setCurrentComment } = useCurrentCommentStore();
  const { control, submit, isValid, reset } = useSendMessage({
    postId,
    parentId: currentComment?.id,
  });

  const footer = useCallback(
  (props: any) => (
    <CommentFooter
      props={props}
      control={control}
      isValid={isValid}
      submit={submit}
    />
  ),
  [control, submit]
);

  return (
    <BottomSheet ref={bottomSheetRef}>
      <BottomSheetPortal
        snapPoints={["98%"]}
        backdropComponent={BottomSheetBackdrop}
        handleComponent={BottomSheetDragIndicator}
        footerComponent={footer}
        onClose={() => {
          setCurrentComment(null);
          reset();
        }}
      >
        <CommentsSection postId={postId} />
      </BottomSheetPortal>
    </BottomSheet>
  );
}
