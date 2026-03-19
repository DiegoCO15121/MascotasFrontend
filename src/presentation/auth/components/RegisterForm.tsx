import InputForm from "@/shared/ui/inputs/InputForm";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { View } from "react-native";

export default function RegisterForm() {
  const [isInvalid, setIsInvalid] = useState(false);
  const { control } = useForm();
  return (
    <View className="gap-y-3">
      <View className="h-30 w-40 bg-gray-300 rounded-lg"></View>

      <InputForm
        control={control}
        name="firstName"
        placeholder="Tu nombre"
        label="Nombre"
        isInvalid={isInvalid}
      />

      <InputForm
        control={control}
        name="lastName"
        placeholder="Tus apellidos"
        label="Apellidos"
        isInvalid={isInvalid}
      />

      <InputForm
        control={control}
        name="email"
        placeholder="example@example.com"
        label="Email"
        isInvalid={isInvalid}
      />

      <InputForm
        control={control}
        name="phone"
        placeholder="123 123 1234"
        label="Telefóno"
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
    </View>
  );
}
