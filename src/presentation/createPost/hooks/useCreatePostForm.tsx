import { useForm } from "react-hook-form";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { createPostDefaultValues } from "../form/createPost.default";

export const useCreatePostForm = () => {
  const methods = useForm<CreatePostFormValuesType>({
    defaultValues: createPostDefaultValues,
  });

  const { trigger, handleSubmit } = methods;

  const validateStepOne = () => {
    return trigger(["postType", "petName", "yearOfBirth", "sex"]);
  };

  const validateStepTwo = () => {
    return trigger([
      "breedId",
      "size",
      "color",
      "isSterilized",
      "isVaccinated",
    ]);
  };

  const validateStepTree = () => {
    return trigger(["description", "imageUrl", "location"]);
  };

  const submit = handleSubmit((data) => {
    console.log(data);
  });

  return {
    validateStepOne,
    validateStepTwo,
    validateStepTree,
    submit,
    methods,
  };
};
