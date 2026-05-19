import { useLocalSearchParams } from "expo-router";
import { useGetPostById } from "../../detailPost/hooks/useGetPostById";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";
import { useEffect } from "react";
import { useController, useFormContext } from "react-hook-form";
import { UpdatePostFormValuesType } from "../form/updatePost.type";
import { PET_SIZE } from "@/domain/shared/value-objects/pet";
import { dateMapper } from "../data/dateMapper";
import { timeMapper } from "../data/timeMapper";

export const useUpdatePostForm = () => {
  const { postId } = useLocalSearchParams();
  const { reset, control, getValues } =
    useFormContext<UpdatePostFormValuesType>();

  const { data, isLoading } = useGetPostById(postId as string);

  useAutoLoader(isLoading);

  useEffect(() => {
    if (data) {
      const { petPost } = data;

      const newData: UpdatePostFormValuesType = {
        postType: petPost.postType,
        specie: petPost.pet.breed.specie,
        petName: petPost.pet.petName,
        yearOfBirth: petPost.pet.yearOfBirth?.toString() ?? "",
        sex: petPost.pet.sex,

        breedId: petPost.pet.breed.id,
        breedName: petPost.pet.breed.name,
        size: petPost.pet.size as PET_SIZE,
        color: petPost.pet.color ?? "",
        isSterilized: petPost.pet.isSterilized ? "t" : "",
        isVaccinated: petPost.pet.isVaccinated ? "t" : "",

        description: petPost.pet.description ?? "",
        imagesUrl: petPost.images,

        location: petPost.location,

        lastSeenTime: timeMapper(petPost.lostPost?.lastSeenTime ?? ''),
        lastSeenDate: dateMapper(petPost.lostPost?.lastSeenDate ?? ''),
        reward: petPost.lostPost?.reward ?? null,
        additionalInfo: petPost.lostPost?.additionalInfo ?? "",
      };
      reset(newData);
    }
  }, [data]);

  const {
    field: { value: postTypeValue, onChange: postTypeOnChange },
  } = useController({ control, name: "postType" });

  const {
    field: { value: specieValue, onChange: specieOnChange },
  } = useController({ control: control, name: "specie" });

  const {
    field: { value: sexValue, onChange: sexOnchange },
  } = useController({ control: control, name: "sex" });

  const {
    field: { onChange: onChangeSize, value: valueSize },
  } = useController({ control, name: "size" });
  const {
    field: { onChange: onChangeSterilized, value: sterilizedValue },
  } = useController({ control, name: "isSterilized" });
  const {
    field: { onChange: onChangeVaccinated, value: vaccinatedValue },
  } = useController({ control, name: "isVaccinated" });
  const {
    field: { onChange: locationOnChange, value: locationValue },
  } = useController({ control, name: "location" });

  return {
    data,
    postTypeOnChange,
    postTypeValue,
    specieValue,
    specieOnChange,
    control,
    sexValue,
    sexOnchange,
    onChangeSize,
    valueSize,
    onChangeSterilized,
    sterilizedValue,
    onChangeVaccinated,
    vaccinatedValue,
    getValues,
    locationOnChange,
    locationValue,
  };
};
