import InputForm from "@/shared/ui/inputs/InputForm";
import { Link } from "expo-router";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Text, View } from "react-native";

export default function LoginForm() {
  const [isInvalid, setIsInvalid] = useState(false);
  const { control } = useForm();
  return (
    <View className="gap-y-3">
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

      <Link href={"/auth/login"}>
        <Text className="text-right text-primary-color">
          ¿Olvidaste tu contraseña?
        </Text>
      </Link>
    </View>
  );
}
