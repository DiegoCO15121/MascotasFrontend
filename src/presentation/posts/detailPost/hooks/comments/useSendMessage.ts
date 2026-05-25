import { useForm } from "react-hook-form";
import { useCreateComment } from "./useCreateComment";
import { useCurrentCommentStore } from "@/presentation/posts/shared/store/currentCommentStore";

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
    formState: { isValid },
  } = useForm({ defaultValues: { content: "" } });

  const { mutate } = useCreateComment();

  const { setCurrentComment } = useCurrentCommentStore();

  const submit = handleSubmit((data) => {
    mutate({ content: data.content, petPostId: postId, parentId });
    setCurrentComment(null);
    reset();
  });

  return { control, isValid, submit, reset };
};
