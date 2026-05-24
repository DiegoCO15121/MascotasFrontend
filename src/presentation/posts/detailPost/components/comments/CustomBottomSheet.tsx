import React from "react";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetBackdrop,
  BottomSheetDragIndicator,
  BottomSheetPortal,
  BottomSheetRef,
  BottomSheetTextInput,
  BottomSheetFooter,
} from "@/shared/ui/gluestack/bottomsheet";
import SendCommentButton from "./SendCommentButton";
import { Controller } from "react-hook-form";
import { useSendMessage } from "../../hooks/comments/useSendMessage";
import CommentsSection from "./CommentsSection";
import { useCurrentCommentStore } from "@/presentation/posts/shared/store/currentCommentStore";
import { Pressable, Text, View } from "react-native";
import { Entypo } from "@expo/vector-icons";

type CustomBottomSheetProps = {
  bottomSheetRef: React.RefObject<BottomSheetRef | null>;
  postId: string;
};

export default function CustomBottomSheet({
  bottomSheetRef,
  postId,
}: CustomBottomSheetProps) {
  const { currentComment, setCurrentComment } = useCurrentCommentStore();
  const { control, submit, isValid } = useSendMessage({
    postId,
    parentId: currentComment?.id,
  });

  const footer = React.useCallback(
    (props: any) => (
      <BottomSheetFooter {...props} className="gap-y-3 pb-10 h-auto bg-background">
        <View className="flex-row items-center mt-1">
          {currentComment !== null && (
            <Pressable onPress={() => setCurrentComment(null)}>
              <View
                className="bg-primary-color/30 border border-primary-color px-2 py-0.5 
              rounded-full flex-row items-center gap-x-1 justify-center"
              >
                <Text className="text-primary-color text-md font-medium">
                  {currentComment.userName}
                </Text>
                <Entypo name="cross" size={18} color="#80c8ed" />
              </View>
            </Pressable>
          )}
        </View>

        <View className="flex-row items-center gap-x-3">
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
        </View>
      </BottomSheetFooter>
    ),
    [control, isValid, currentComment],
  );

  return (
    <BottomSheet ref={bottomSheetRef}>
      <BottomSheetPortal
        snapPoints={["65%", "90%"]}
        backdropComponent={BottomSheetBackdrop}
        handleComponent={BottomSheetDragIndicator}
        footerComponent={footer}
        onClose={() => setCurrentComment(null)}
      >
        <BottomSheetContent>
          <CommentsSection postId={postId} />
        </BottomSheetContent>
      </BottomSheetPortal>
    </BottomSheet>
  );
}
