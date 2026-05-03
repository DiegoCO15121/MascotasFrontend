import { InputImage } from "@/shared/ui/inputs";
import {
  StandarButton,
  ArrowButton,
  UbicationButton,
} from "@/shared/ui/buttons";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { useRouter } from "expo-router";
import { useFormContext } from "react-hook-form";
import { ScrollView, Text, View } from "react-native";
import { useMemo } from "react";
import { useImageField } from "@/shared/hooks";
import { useCreatePostForm } from "../hooks/useCreatePostForm";

const maxImages = 3;

export default function StepThreeScreen() {
  const router = useRouter();
  const handleBack = () => {
    router.replace("/(protected)/(stack)/posts/steps/stepTwo");
  };
  const { getValues, setValue, watch } =
    useFormContext<CreatePostFormValuesType>();
  const postType = getValues("postType");
  const currentImages = watch("imagesUrl") || [];

  const onImageSelected = (uri: string) => {
    if (currentImages.length < maxImages) {
      setValue("imagesUrl", [...currentImages, uri]);
    }
  };

  const { handlePickImage } = useImageField(onImageSelected);

  const {submit} = useCreatePostForm()

  const leftImages = useMemo(() => {
    const substraction = maxImages - currentImages.length;

    return substraction === 3 ? 1 : substraction;
  }, [currentImages, maxImages]);

  return (
    <View className="flex-1 gap-y-10 h-screen-safe mt-10">
      <Text className="text-center text-xl font-bold text-slate-700 uppercase shrink">
        Datos Específicos de la publicación
      </Text>

      <View className="">
        <ScrollView horizontal>
          <View className="flex-row gap-x-15 h-full p-3">
            {Array.from({ length: leftImages }).map((_, index) => (
              <InputImage
                onPress={handlePickImage}
                variant="square"
                isProfilePicture={false}
                key={index}
              />
            ))}
          </View>
        </ScrollView>
      </View>

      <UbicationButton
        label={
          postType === "lost"
            ? "Última Ubicación de la Mascota"
            : "Ubicación de adoción"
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
    </View>
  );
}
