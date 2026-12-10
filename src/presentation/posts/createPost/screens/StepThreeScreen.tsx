import { InputForm, InputImage } from "@/shared/ui/inputs";
import {
  StandarButton,
  ArrowButton,
  UbicationButton,
} from "@/shared/ui/buttons";
import { CreatePostFormValuesType } from "../form/createPost.types";
import { useRouter } from "expo-router";
import { useFormContext } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useMemo } from "react";
import { useImageField } from "@/shared/hooks";
import { useCreatePostForm } from "../hooks/useCreatePostForm";
import { useModalStore } from "@/shared/ui/modal/store/modalStore";
import LocationModal from "../../../../shared/ui/modal/ui/LocationModal";
import { usePostLocation } from "../hooks/usePostLocation";
import { POST_TYPE } from "@/domain/post/enums";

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
    router.replace("/posts/steps/stepTwo");
  };
  const { getValues, setValue, watch, control } =
    useFormContext<CreatePostFormValuesType>();

  const { handlePickImage } = useImageField(onImageSelected);

  const { submit, imagesError } = useCreatePostForm();

  const postType = getValues("postType");
  const currentImages = watch("imagesUrl") || [];

  const totalSlots = useMemo(() => {
    if (currentImages.length >= maxImages) return maxImages;
    return currentImages.length + 1;
  }, [currentImages.length]);

  const { data, isLoading } = usePostLocation({ control });

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView>
        <View className="flex-1 gap-y-8 h-auto my-10">
          <Text className="text-center text-xl font-bold text-slate-700 dark:text-neutral-100 uppercase shrink">
            Datos Específicos de la publicación
          </Text>

          <View
            className={`${currentImages.length === 0 ? "items-center" : ""}`}
          >
            <ScrollView horizontal>
              <View
                className={`flex-row h-full p-3 ${currentImages.length === 0 ? "" : "gap-x-10"}`}
              >
                {Array.from({ length: totalSlots }).map((_, index) => (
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
              postType === POST_TYPE.LOST
                ? "Última Ubicación de la Mascota"
                : "Ubicación de adopción"
            }
          />

          {postType === POST_TYPE.LOST && (
            <>
              <InputForm
                control={control}
                label="Recompensa (MXN)"
                name="reward"
                placeholder="5.50"
                keyboardType="decimal-pad"
              />

              <InputForm
                control={control}
                label="Detalles Adicionales"
                name="additionalInfo"
                placeholder="Puedes proporcionar más información para facilitar la búsqueda"
                textArea
              />
            </>
          )}

          <StandarButton text="Crear Publicación" onPress={submit} />

          <View className="items-center">
            <ArrowButton
              onPress={handleBack}
              right={false}
              size="size-20"
              iconSize={30}
            />
          </View>

          <LocationModal
            name={"location"}
            control={control}
            title="Confirma la ubicación de la mascota"
            isLostMap={postType === POST_TYPE.LOST}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
