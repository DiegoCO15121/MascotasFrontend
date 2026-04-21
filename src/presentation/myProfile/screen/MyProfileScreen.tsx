import { View, Text, Pressable } from "react-native";
import React from "react";
import InputImage from "@/shared/ui/inputs/InputImage";
import InputForm from "@/shared/ui/inputs/InputForm";
import { useMyProfileForm } from "../hooks/useMyProfileForm";
import StandarButton from "@/shared/ui/buttons/StandarButton";
import UbicationButton from "@/shared/ui/buttons/UbicationButton";

export default function MyProfileScreen() {
  const { control, errors } = useMyProfileForm();

  return (
    <View className="gap-y-10 ">
      <InputImage onPress={() => {}} />

      <View className="gap-y-3">
        <InputForm label="Nombre" control={control} name="name" />
        <InputForm label="Apellidos" control={control} name="lastname" />
        <InputForm label="email" control={control} name="email" />
        <InputForm label="Télefono" control={control} name="phone" />

        <UbicationButton label="Ubicación Actual" currentLocation="New York, Lower Manhattan, ESU" />
      </View>

      <StandarButton text="Guardar Cambios" />
    </View>
  );
}
