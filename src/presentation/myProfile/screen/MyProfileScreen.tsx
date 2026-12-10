import { InputForm, InputImage } from "@/shared/ui/inputs";
import { StandarButton, UbicationButton } from "@/shared/ui/buttons";
import { useMyProfileForm } from "../hooks/useMyProfileForm";
import { ScrollView, View } from "react-native";
import LocationModal from "@/shared/ui/modal/ui/LocationModal";
import { useModalStore } from "@/shared/ui/modal/store/modalStore";
import { useGetAddress } from "@/shared/hooks/useGetAddress";
import { useImageField } from "@/shared/hooks";
import { USER_TYPES } from "@/domain/user/enums/User";
import { useGetProfile } from "../hooks/useGetProfile";
import { useEffect } from "react";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";

export default function MyProfileScreen() {
  const {
    control,
    profileImageUrlValue,
    profileImageUrlOnChange,
    submit,
    latitude,
    longitude,
    userType,
    reset,
    userId,
  } = useMyProfileForm();
  const { setShowModal } = useModalStore();

  const { data, isLoading } = useGetAddress({
    lat: latitude,
    lng: longitude,
  });

  const { data: profileData, isLoading: isLoadingProfileData } = useGetProfile({
    userId: userId ?? "",
    userType: userType as USER_TYPES,
  });

  useAutoLoader(isLoadingProfileData);

  useEffect(() => {
    if (profileData) {
      reset(profileData);
    }
  }, [profileData]);

  const { handlePickImage } = useImageField(profileImageUrlOnChange);

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <View className="gap-y-10 my-10 flex-1">
        <InputImage value={profileImageUrlValue} onPress={handlePickImage} />

        <View className="gap-y-3">
          {userType === USER_TYPES.PERSON ? (
            <>
              <InputForm label="Nombre" control={control} name="firstName" />

              <InputForm label="Apellidos" control={control} name="lastName" />
            </>
          ) : (
            <>
              <InputForm label="Nombre" control={control} name="name" />

              <InputForm
                textArea
                label="Descripción"
                control={control}
                name="description"
              />
            </>
          )}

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
