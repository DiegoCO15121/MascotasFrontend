import { useController, useForm, useWatch } from "react-hook-form";
import { UpdateMyProfileFormType } from "../form/profile.type";
import { useGetProfile } from "./useGetProfile";
import * as SecureStore from "expo-secure-store";
import { USER_TYPES } from "@/domain/user/enums/User";
import { useEffect } from "react";
import { UpdateMyProfileDefaultValues } from "../form/profile.default";

export const useMyProfileForm = () => {
  const userId = SecureStore.getItem("userId");
  const userType = SecureStore.getItem("userType");

  const { data } = useGetProfile({
    userId: userId ?? "",
    userType: userType as USER_TYPES,
  });

  const { handleSubmit, control, reset } = useForm<UpdateMyProfileFormType>({
    defaultValues: UpdateMyProfileDefaultValues,
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data]);

  const {
    field: { value: profileImageUrlValue, onChange: profileImageUrlOnChange },
  } = useController({ control, name: "profileImageUrl" });

  const location = useWatch({ control, name: "location" });

  const { latitude, longitude } = location;

  const submit = handleSubmit((data) => {});

  return {
    control,
    profileImageUrlValue,
    profileImageUrlOnChange,
    submit,
    latitude,
    longitude,
  };
};
