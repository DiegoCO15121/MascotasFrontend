import { CreatePostFormValuesType } from "../form/createPost.types";
import { createPostDefaultValues } from "../form/createPost.default";
import { useCreatePost } from "./useCreatePost";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";
import { useController, useForm, useFormContext } from "react-hook-form";
import { validateImages } from "../form/createPost.rules";

export const useCreatePostForm = () => {
  const { handleSubmit, trigger, control, reset } =
    useFormContext<CreatePostFormValuesType>();

  const {
    fieldState: { error: imagesError },
  } = useController({
    control,
    name: "imagesUrl",
    rules: {
      validate: validateImages,
    },
  });

  const { mutate, isPending } = useCreatePost();

  useAutoLoader(isPending);

  const submit = handleSubmit(async (data) => {
    const isValidImages = await trigger("imagesUrl");

    if (!isValidImages) return;

    console.log("si");

    const { imagesUrl, breedName, specie, ...postData } = data;

    const postDataMapped = {
      ...postData,
      yearOfBirth: Number(postData.yearOfBirth),
      isSterilized: postData.isSterilized.length !== 0,
      isVaccinated: postData.isVaccinated.length !== 0,
    };

    mutate({ data: postDataMapped, images: imagesUrl });

    reset();
  });

  return { submit, imagesError };
};
