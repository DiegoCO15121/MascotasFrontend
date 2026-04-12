import { View, Text, Pressable } from "react-native";
import React from "react";
import InputImage from "@/shared/ui/inputs/InputImage";
import InputForm from "@/shared/ui/inputs/InputForm";
import { useMyProfileForm } from "../hooks/useMyProfileForm";
import StandarButton from "@/shared/ui/buttons/StandarButton";

export default function MyProfileScreen() {
  const { control, errors } = useMyProfileForm();

  return (
    <View className="gap-y-10 ">
      <InputImage onPress={() => {}} />

      <View className="gap-y-3">
        <InputForm
          label="Nombre"
          control={control}
          name="name"
          isInvalid={false}
        />
        <InputForm
          label="Apellidos"
          control={control}
          name="lastname"
          isInvalid={false}
        />
        <InputForm
          label="email"
          control={control}
          name="email"
          isInvalid={false}
        />
        <InputForm
          label="Télefono"
          control={control}
          name="phone"
          isInvalid={false}
        />

        <View className="gap-y-2">
          <Text className="text-slate-500 font-bold">Ubicacion actual</Text>
          <Pressable className="bg-slate-200 border border-slate-500 rounded-lg p-4 justify-center">
            <Text className="text-slate-700 font-black">
              New York, Lower Manhattan, ESU
            </Text>
          </Pressable>
        </View>
      </View>

      <StandarButton text="Guardar Cambios" />
    </View>
  );
}
