import { CreatePostFormValuesType } from "../form/createPost.types";
import { useCreatePost } from "./useCreatePost";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";
import { useController, useFormContext } from "react-hook-form";
import { POST_TYPE } from "@/domain/post/enums";
import { formatDate } from "@/presentation/posts/createPost/lib/formatDate";
import { formatTime } from "@/presentation/posts/createPost/lib/formatTime";
import { validateImages } from "../../shared/form/post.rules";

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

    const {
      imagesUrl,
      breedName,
      specie,
      lastSeenDate,
      lastSeenTime,
      reward,
      additionalInfo,
      ...postData
    } = data; 

    const postDataMapped = {
      ...postData,
      yearOfBirth: Number(postData.yearOfBirth),
      isSterilized: postData.isSterilized.length !== 0,
      isVaccinated: postData.isVaccinated.length !== 0,
      lostPost:
        postData.postType === POST_TYPE.ADOPTION
          ? null
          : { lastSeenDate: formatDate(lastSeenDate), lastSeenTime: formatTime(lastSeenTime), reward: Number(reward), additionalInfo },
    };

    mutate({ data: postDataMapped, images: imagesUrl });
  });

  return { submit, imagesError };
};
