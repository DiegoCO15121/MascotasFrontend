import { InputImage } from "@/shared/ui/inputs";
import {
  StandarButton,
  ArrowButton,
  UbicationButton,
} from "@/shared/ui/buttons";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { useRouter } from "expo-router";
import { useController, useFormContext } from "react-hook-form";
import { ScrollView, Text, View } from "react-native";
import { useEffect, useMemo } from "react";
import { useCurrentLocation, useImageField } from "@/shared/hooks";
import { useCreatePostForm } from "../hooks/useCreatePostForm";
import { useGetAddress } from "@/shared/hooks/useGetAddress";
import { useModalStore } from "@/shared/ui/modal/store/modalStore";
import LocationModal from "../components/LocationModal";
import { usePostLocation } from "../hooks/usePostLocation";

const maxImages = 3;

export default function StepThreeScreen() {
  const { setShowModal } = useModalStore();
  const onImageSelected = (uri: string) => {
    if (currentImages.length < maxImages) {
      setValue("imagesUrl", [...currentImages, uri], { shouldValidate: true });
    }
  };

  const router = useRouter();
  const handleBack = () => {
    router.replace("/(protected)/(stack)/posts/steps/stepTwo");
  };
  const { getValues, setValue, watch, control } =
    useFormContext<CreatePostFormValuesType>();

 /*  const {
    field: { onChange, value },
    fieldState: { isTouched },
  } = useController<CreatePostFormValuesType, "location">({
    control,
    name: "location",
  }); */
  const { handlePickImage } = useImageField(onImageSelected);

  const { submit, imagesError } = useCreatePostForm();

  const postType = getValues("postType");
  const currentImages = watch("imagesUrl") || [];

  const leftImages = useMemo(() => {
    const substraction = maxImages - currentImages.length;

    return substraction === 3 ? 1 : substraction;
  }, [currentImages, maxImages]);

  /* useEffect(() => {
    if (location && !isTouched) {
      setValue("location", location);
    }
  }, [location]);

  const { data, isLoading } = useGetAddress({
    lat: value.latitude,
    lng: value.longitude,
  }); */

  const {data, isLoading} = usePostLocation({control})

  return (
    <View className="flex-1 gap-y-8 h-screen-safe mt-10">
      <Text className="text-center text-xl font-bold text-slate-700 uppercase shrink">
        Datos Específicos de la publicación
      </Text>

      <View className={`${currentImages.length === 0 ? "items-center" : ""}`}>
        <ScrollView horizontal>
          <View
            className={`flex-row h-full p-3 ${currentImages.length === 0 ? "" : "gap-x-10"}`}
          >
            {Array.from({ length: leftImages }).map((_, index) => (
              <InputImage
                value={currentImages[index]}
                onPress={handlePickImage}
                variant="square"
                isProfilePicture={false}
                key={index}
              />
            ))}
          </View>
        </ScrollView>
        <Text className="text-red-500">{imagesError?.message}</Text>
      </View>

      <UbicationButton
        onPress={() => setShowModal(true)}
        currentLocation={data?.address}
        isLoading={isLoading || !data}
        label={
          postType === "lost"
            ? "Última Ubicación de la Mascota"
            : "Ubicación de adopción"
        }
      />

      <StandarButton text="Crear Publicación" onPress={submit} />

      <View className="items-center">
        <ArrowButton
          onPress={handleBack}
          right={false}
          size="size-20"
          iconSize={30}
        />
      </View>

      <LocationModal control={control} />
    </View>
  );
}
