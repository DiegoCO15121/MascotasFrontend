import { useCurrentLocation } from "@/shared/hooks";
import { useGetAddress } from "@/shared/hooks/useGetAddress";
import { useController, type Control } from "react-hook-form";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { useEffect } from "react";
import { UpdatePostFormValuesType } from "../../editPost/form/updatePost.type";

export const usePostLocation = ({
  control,
}: {
  control: Control<CreatePostFormValuesType | UpdatePostFormValuesType | any>;
}) => {
  const { location } = useCurrentLocation();

  const {
    field: { onChange, value },
    fieldState: { isDirty },
  } = useController<
    CreatePostFormValuesType | UpdatePostFormValuesType | any,
    "location"
  >({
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
