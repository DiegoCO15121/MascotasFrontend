import { useForm } from "react-hook-form";
import { useCreateComment } from "./useCreateComment";

export const useSendMessage = (postId: string) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm({ defaultValues: { content: "" } });

  const { mutate } = useCreateComment();

  const submit = handleSubmit((data) => {
    console.log(data)
    mutate({ content: data.content, petPostId: postId });
    reset();
  });

  return { control, isValid, submit };
};
