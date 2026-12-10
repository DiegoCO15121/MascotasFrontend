import { InputForm } from "@/shared/ui/inputs";
import { useLoginForm } from "../hooks/login/useLoginForm";
import { StandarButton } from "@/shared/ui/buttons";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import React from "react";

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
          required="El email es requerido"
        />

        <InputForm
          control={control}
          name="password"
          type="password"
          placeholder="Tu contraseña"
          label="Password"
          required="La contraseña es requerida"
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
