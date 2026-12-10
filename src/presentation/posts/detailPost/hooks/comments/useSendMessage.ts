import { useForm } from "react-hook-form";
import { useCreateComment } from "./useCreateComment";
import { useCurrentCommentStore } from "@/presentation/posts/shared/store/currentCommentStore";

export type CommentFormValues = { content: string };

export const useSendMessage = ({
  postId,
  parentId,
}: {
  postId: string;
  parentId?: string | null;
}) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting, isValid },
  } = useForm<CommentFormValues>({
    defaultValues: { content: "" },
    mode: "onChange",
  });

  const { mutateAsync } = useCreateComment();

  const { setCurrentComment } = useCurrentCommentStore();

  const submit = handleSubmit(async (data) => {
    try {
      await mutateAsync({
        content: data.content.trim(),
        petPostId: postId,
        parentId,
      });
      setCurrentComment(null);
      reset();
    } catch {
      // The mutation owns user-facing error reporting and keeps the draft intact.
    }
  });

  return { control, isSubmitting, isValid, submit, reset };
};
