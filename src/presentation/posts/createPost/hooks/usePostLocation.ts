import { useCurrentLocation } from "@/shared/hooks";
import { useGetAddress } from "@/shared/hooks/useGetAddress";
import { useController, type Control } from "react-hook-form";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { useEffect } from "react";

export const usePostLocation = ({
  control,
}: {
  control: Control<CreatePostFormValuesType>;
}) => {
  const { location } = useCurrentLocation();
  console.log("POSTLOCATION: ", location);

  const {
    field: { onChange, value },
    fieldState: { isDirty },
  } = useController<CreatePostFormValuesType, "location">({
    control,
    name: "location",
  });

  useEffect(() => {
    if (location && !isDirty) {
      onChange(location);
    }
  }, [location]);

  const { data, isLoading } = useGetAddress({
    lat: value.latitude,
    lng: value.longitude,
  });

  return { data, isLoading };
};
