import { useForm } from "react-hook-form";
import { useCreateComment } from "./useCreateComment";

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

  const submit = handleSubmit((data) => {
    mutate({ content: data.content, petPostId: postId, parentId });
    reset();
  });

  return { control, isValid, submit };
};
