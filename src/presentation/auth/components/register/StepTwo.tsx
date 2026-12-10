import { useCurrentLocation } from "@/shared/hooks/useCurrentLocation";
import MapComponent from "@/shared/ui/appMapView/AppMapView";
import InputForm from "@/shared/ui/inputs/InputForm";
import React, { useEffect } from "react";
import { useController, useFormContext, useWatch } from "react-hook-form";
import { Text, View } from "react-native";
import { RegisterFormValuesType } from "../../forms/register/register.types";
import {
  validateEmail,
  validatePassword,
} from "../../forms/register/register.rules";
import SecondarySpinner from "@/shared/loading/ui/SecondarySpinner";

export default function StepTwo() {
  const { location, loading } = useCurrentLocation();
  const { control, setValue } = useFormContext<RegisterFormValuesType>();
  const {
    field: { onChange, value },
    fieldState: { isTouched },
  } = useController<RegisterFormValuesType, "location">({
    name: "location",
    control,
  });
  const password = useWatch({ name: "password", control });

  useEffect(() => {
    if (location && !isTouched) {
      setValue("location", location);
    }
  }, [location?.latitude, location?.longitude]);

  return (
    <View className="gap-y-3">
      <View className="w-full h-70 gap-y-2">
        <Text className="text-slate-500 dark:text-neutral-400 font-bold">
          Proporciona tu ubicación
        </Text>

        {!loading ? (
          <MapComponent
            onChangeLocation={onChange}
            latitude={value?.latitude ?? location!.latitude}
            longitude={value?.longitude ?? location!.longitude}
          />
        ) : (
          <SecondarySpinner />
        )}
      </View>

      <InputForm
        control={control}
        name="email"
        placeholder="example@example.com"
        label="Email"
        required="El email es requerido"
        validate={validateEmail}
      />

      <InputForm
        control={control}
        name="password"
        type="password"
        placeholder="Tu contraseña"
        label="Password"
        validate={validatePassword}
        required="La contraseña es requerida"
      />

      <InputForm
        control={control}
        name="confirmPassword"
        type="password"
        placeholder="Tu contraseña"
        label="Confirmar contraseña"
        validate={(value) =>
          value === password || "Las contraseñas no coinciden"
        }
        required="Confirmar la contraseña es requerido"
      />
    </View>
  );
}
