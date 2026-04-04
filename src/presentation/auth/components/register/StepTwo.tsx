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

export default function StepTwo() {
  const { location } = useCurrentLocation();
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<RegisterFormValuesType>();

  //console.log(location)

  const password = useWatch({ name: "password", control });

  const {
    field: { onChange, value },
  } = useController<RegisterFormValuesType, "location">({
    name: "location",
    control,
  });

  useEffect(() => {
    if (location) {
      setValue("location", location);
    }
  }, [location]);

  return (
    <View className="gap-y-3">
      <View className="w-full h-70 gap-y-2">
        <Text className="text-slate-500 font-bold">
          Proporciona tu ubicación
        </Text>
        {location && (
          <MapComponent
            onChangeLocation={onChange}
            latitude={value?.latitude ?? location.latitude}
            longitude={value?.longitude ?? location.longitude}
          />
        )}
      </View>

      <InputForm
        control={control}
        name="email"
        placeholder="example@example.com"
        label="Email"
        isInvalid={!!errors.email}
        required="El email es requerido"
        validate={validateEmail}
      />

      <InputForm
        control={control}
        name="password"
        type="password"
        placeholder="Tu contraseña"
        label="Password"
        isInvalid={!!errors.password}
        validate={validatePassword}
        required="La contraseña es requerida"
      />

      <InputForm
        control={control}
        name="confirmPassword"
        type="password"
        placeholder="Tu contraseña"
        label="Confirmar contraseña"
        isInvalid={!!errors.confirmPassword}
        validate={(value) =>
          value === password || "Las contraseñas no coinciden"
        }
        required="Confirmar la contraseña es requerido"
      />
    </View>
  );
}
