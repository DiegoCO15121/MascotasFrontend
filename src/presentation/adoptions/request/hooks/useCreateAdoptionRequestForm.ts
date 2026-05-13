import { useController, useFormContext } from "react-hook-form";
import { RequestFormType } from "../form/request.types";
import { useCreateAdoptionRequest } from "./useCreateAdoptionRequest";
import {
  PET_STAY_LOCATION,
  REQUEST_HOUSING_TYPE,
} from "@/domain/adoption/enums";
import { useLocalSearchParams } from "expo-router";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";

export const useCreateAdoptionRequestForm = () => {
  const { control, handleSubmit } = useFormContext<RequestFormType>();

  const {
    field: { value: valueAcceptsVisitis, onChange: onChangeAcceptsVisitis },
  } = useController<RequestFormType, "acceptsFollowUpVisits">({
    control: control,
    name: "acceptsFollowUpVisits",
  });

  const { postId } = useLocalSearchParams();

  const { mutate, isPending } = useCreateAdoptionRequest();

  useAutoLoader(isPending)

  const submit = handleSubmit(async (data) => {
    console.log(data);
    const {
      housingType,
      isOwned,
      allowsPets,
      hasChildren,
      hasAllergies,
      hasOtherPets,
      petStayLocation,
      hoursAlone,
      ...leftData
    } = data;

    const newData = {
      housingType: housingType as REQUEST_HOUSING_TYPE,
      isOwned: isOwned === "true",
      allowsPets: allowsPets === undefined ? undefined : allowsPets === "true",
      hasChildren: hasChildren === "true",
      hasAllergies: hasAllergies === "true",
      hasOtherPets: hasOtherPets === "true",
      petStayLocation: petStayLocation as PET_STAY_LOCATION,
      hoursAlone: Number(hoursAlone),
      ...leftData,
    };

    mutate({ data: newData, postId: postId as string });
  });

  return { submit, valueAcceptsVisitis, onChangeAcceptsVisitis };
};
