import InputForm from "@/shared/ui/inputs/InputForm";
import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import { useLoginForm } from "../hooks/login/useLoginForm";
import StandarButton from "@/shared/ui/buttons/StandarButton";

export default function LoginForm() {
  const { control, submit, errors } = useLoginForm();

  return (
    <View className="gap-y-5">

      

      <View className="gap-y-3">
        <InputForm
          control={control}
          name="email"
          placeholder="example@example.com"
          label="Email"
          isInvalid={!!errors.email}
        />

        <InputForm
          control={control}
          name="password"
          type="password"
          placeholder="Tu contraseña"
          label="Password"
          isInvalid={!!errors.password}
        />

        <Link href={"/auth/login"}>
          <Text className="text-right text-primary-color">
            ¿Olvidaste tu contraseña?
          </Text>
        </Link>
      </View>

      <StandarButton text="Inciar Sesión" onPress={submit} />
    </View>
  );
}
