import React from "react";
import { Pressable, Text, View } from "react-native";
import { Controller, Control } from "react-hook-form";
import {
  BottomSheetFooter,
  BottomSheetTextInput,
} from "@/shared/ui/gluestack/bottomsheet";
import SendCommentButton from "./SendCommentButton";
import { Entypo } from "@expo/vector-icons";
import { useCurrentCommentStore } from "@/presentation/posts/shared/store/currentCommentStore";
import { CommentFormValues } from "../../hooks/comments/useSendMessage";

type CommentFooterProps = {
  props: any;
  control: Control<CommentFormValues>;
  isSubmitting: boolean;
  isValid: boolean;
  submit: () => Promise<void>;
};

export default function CommentFooter({
  props,
  control,
  isSubmitting,
  isValid,
  submit,
}: CommentFooterProps) {
  const { currentComment, setCurrentComment } = useCurrentCommentStore();

  return (
    <BottomSheetFooter {...props} className="gap-y-3 pb-10 h-auto bg-background">
      <View className="flex-row items-center mt-1">
        {currentComment !== null && (
          <Pressable onPress={() => setCurrentComment(null)}>
            <View className="bg-primary-color/30 border border-primary-color px-2 py-0.5 rounded-full flex-row items-center gap-x-1 justify-center">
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
            validate: (value) =>
              value.trim().length > 0 || "Contenido de comentario obligatorio",
          }}
          render={({ field: { value, onChange } }) => (
            <BottomSheetTextInput
              multiline
             /*  textAlignVertical="top" */
              value={value}
              onChangeText={onChange}
              placeholder="Escribe un comentario..."
            />
          )}
        />
        <SendCommentButton
          onPress={submit}
          disabled={!isValid || isSubmitting}
        />
      </View>
    </BottomSheetFooter>
  );
}
