import InputForm from "@/shared/ui/inputs/InputForm";
import MapComponent from "@/shared/ui/mapView/Map";
import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { View } from "react-native";
import { RegisterFormValuesType } from "../../forms/register/register.types";

export default function StepTwo() {
  const [isInvalid, setIsInvalid] = useState(false);

  const {
    control,
    formState: { errors },
  } = useFormContext<RegisterFormValuesType>();
  return (
    <View className="gap-y-3">
      <View className="w-50 h-50">
        <MapComponent />
      </View>
      <InputForm
        control={control}
        name="email"
        placeholder="example@example.com"
        label="Email"
        isInvalid={isInvalid}
      />

      <InputForm
        control={control}
        name="password"
        type="password"
        placeholder="Tu contraseña"
        label="Password"
        isInvalid={isInvalid}
      />

      <InputForm
        control={control}
        name="confirmPassword"
        type="password"
        placeholder="Tu contraseña"
        label="Confirmar contraseña"
        isInvalid={isInvalid}
      />
    </View>
  );
}
