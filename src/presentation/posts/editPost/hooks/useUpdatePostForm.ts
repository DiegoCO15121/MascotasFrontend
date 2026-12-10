import { useLocalSearchParams } from "expo-router";
import { useGetPostById } from "../../detailPost/hooks/useGetPostById";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";
import { useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { UpdatePostFormValuesType } from "../form/updatePost.type";
import { useUpdatePost } from "./useUpdatePost";
import { postToForm } from "../mappers/postToForm";
import { useFieldController } from "./useFieldController";
import { getChangedFields } from "../utils/getChangedFields";
import { formToUpdatePayload } from "../mappers/formToUpdatePayload";

export const useUpdatePostForm = () => {
  const { postId } = useLocalSearchParams();

  const { reset, control, handleSubmit } =
    useFormContext<UpdatePostFormValuesType>();

  const { data, isLoading } = useGetPostById(postId as string);

  const { mutate } = useUpdatePost();

  useAutoLoader(isLoading);

  const originalValues = useRef<UpdatePostFormValuesType | null>(null);

  useEffect(() => {
    if (!data) return;

    const formData = postToForm(data.petPost);

    originalValues.current = formData;

    reset(formData);
  }, [data]);

  const specie = useFieldController({
    control,
    name: "specie",
  });

  const sex = useFieldController({
    control,
    name: "sex",
  });

  const size = useFieldController({
    control,
    name: "size",
  });

  const sterilized = useFieldController({
    control,
    name: "isSterilized",
  });

  const vaccinated = useFieldController({
    control,
    name: "isVaccinated",
  });

  const location = useFieldController({
    control,
    name: "location",
  });

  const submit = handleSubmit((values) => {
    if (!originalValues.current) return;

    const changedFields = getChangedFields(values, originalValues.current);

    const payload = formToUpdatePayload({
      data: changedFields,
      postType: data?.petPost.postType,
    });

    mutate({
      data: payload,
      postId: postId as string,
    });
  });

  return {
    data,
    control,
    submit,

    specie,
    sex,
    size,
    sterilized,
    vaccinated,
    location,
  };
};
