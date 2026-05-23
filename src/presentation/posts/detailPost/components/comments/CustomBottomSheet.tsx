import React from "react";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetBackdrop,
  BottomSheetDragIndicator,
  BottomSheetItem,
  BottomSheetItemText,
  BottomSheetPortal,
  BottomSheetRef,
  BottomSheetTextInput,
  BottomSheetFooter,
} from "@/shared/ui/gluestack/bottomsheet";
import SendCommentButton from "./SendCommentButton";
import { Controller } from "react-hook-form";
import { useSendMessage } from "../../hooks/comments/useSendMessage";
import { useGetComments } from "../../hooks/comments/useGetComments";
import CommentsSection from "./CommentsSection";

type CustomBottomSheetProps = {
  bottomSheetRef: React.RefObject<BottomSheetRef | null>;
  postId: string;
};

export default function CustomBottomSheet({
  bottomSheetRef,
  postId,
}: CustomBottomSheetProps) {
  const { control, submit, isValid } = useSendMessage(postId);

  const footer = React.useCallback(
    (props: any) => (
      <BottomSheetFooter
        {...props}
        className="flex-row gap-x-3 items-center pb-10"
      >
        <Controller
          control={control}
          name="content"
          rules={{
            required: "Contenido de comentario obligatorio",
            validate: (value) => value.length !== 0,
          }}
          render={({ field: { value, onChange } }) => (
            <BottomSheetTextInput
            multiline
            textAlignVertical="top"
              value={value}
              onChangeText={onChange}
              placeholder="Escribe un comentario..."
            />
          )}
        />

        <SendCommentButton onPress={submit} disabled={isValid} />
      </BottomSheetFooter>
    ),
    [control, submit],
  );

  return (
    <BottomSheet ref={bottomSheetRef}>
      <BottomSheetPortal
        snapPoints={["65%", "90%"]}
        backdropComponent={BottomSheetBackdrop}
        handleComponent={BottomSheetDragIndicator}
        footerComponent={footer}
      >
        <BottomSheetContent>
          <CommentsSection postId={postId} />
        </BottomSheetContent>
      </BottomSheetPortal>
    </BottomSheet>
  );
}
