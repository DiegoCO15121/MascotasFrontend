import { CreatePostFormValuesType } from "../form/createPost.types";
import { createPostDefaultValues } from "../form/createPost.default";
import { useCreatePost } from "./useCreatePost";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";
import { useForm } from "react-hook-form";

export const useCreatePostForm = () => {
  const { handleSubmit, reset } = useForm<CreatePostFormValuesType>({
    defaultValues: createPostDefaultValues,
  });

  const { mutate, isPending } = useCreatePost();

  useAutoLoader(isPending);

  const submit = handleSubmit((data) => {
    const { imagesUrl, ...postData } = data;

    const postDataMapped = {
      ...postData,
      yearOfBirth: Number(postData.yearOfBirth),
      isSterilized: postData.isSterilized.length !== 0,
      isVaccinated: postData.isVaccinated.length !== 0,
    };

    mutate({ data: postDataMapped, images: imagesUrl });

    reset();
  });

  return { submit };
};
