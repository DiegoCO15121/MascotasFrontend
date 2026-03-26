import { useCurrentLocation } from "@/shared/hooks/useCurrentLocation";
import MapComponent from "@/shared/ui/appMapView/AppMapView";
import InputForm from "@/shared/ui/inputs/InputForm";
import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Text, View } from "react-native";
import { RegisterFormValuesType } from "../../forms/register/register.types";

export default function StepTwo() {
  const [isInvalid, setIsInvalid] = useState(false);
  const { location, error } = useCurrentLocation();

  const {
    control,
    formState: { errors },
  } = useFormContext<RegisterFormValuesType>();
  return (
    <View className="gap-y-3">
      <View className="w-full h-70 gap-y-2">
        <Text className="text-slate-500 font-bold">
          Proporciona tu ubicación
        </Text>
        {location && (
          <MapComponent
            latitude={location?.latitude}
            longitude={location?.longitude}
          />
        )}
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
