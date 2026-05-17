import { InputForm, InputImage } from "@/shared/ui/inputs";
import { StandarButton, UbicationButton } from "@/shared/ui/buttons";
import { useMyProfileForm } from "../hooks/useMyProfileForm";
import { ScrollView, View } from "react-native";
import LocationModal from "@/shared/ui/modal/ui/LocationModal";
import { useModalStore } from "@/shared/ui/modal/store/modalStore";
import { useGetAddress } from "@/shared/hooks/useGetAddress";
import { useController } from "react-hook-form";
import { useImageField } from "@/shared/hooks";

export default function MyProfileScreen() {
  const {
    control,
    profileImageUrlValue,
    profileImageUrlOnChange,
    submit,
    latitude,
    longitude,
  } = useMyProfileForm();
  const { setShowModal } = useModalStore();

  const { data, isLoading } = useGetAddress({
    lat: latitude,
    lng: longitude,
  });

  const {
    field: { onChange: onChangeImage, value: image },
  } = useController({ control, name: "profileImageUrl" });

  const { handlePickImage } = useImageField(onChangeImage);

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <View className="gap-y-10 my-10 flex-1">
        <InputImage
          value={image}
          onPress={handlePickImage}
        />

        <View className="gap-y-3">
          <InputForm label="Nombre" control={control} name="firstName" />
          <InputForm label="Apellidos" control={control} name="lastName" />
          <InputForm label="Email" control={control} name="email" />
          <InputForm label="Teléfono" control={control} name="phone" />

          <UbicationButton
            onPress={() => setShowModal(true)}
            isLoading={isLoading}
            label="Ubicación Actual"
            currentLocation={data?.address}
          />
        </View>

        <StandarButton text="Guardar Cambios" onPress={submit} />

        <LocationModal
          name="location"
          control={control}
          title="Confirma tu Ubicación"
        />
      </View>
    </ScrollView>
  );
}
