import SocialMediaButtons from "@/shared/ui/buttons/SocialMediaButtons";
import StandarButton from "@/shared/ui/buttons/StandarButton";
import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import RegisterForm from "../components/RegisterForm";

export default function RegisterScreen() {
  return (
    <View className="h-screen gap-y-10">
      <View className="gap-y-3 mt-10">
        <Text className="text-3xl text-center font-bold text-slate-700">
          Crea tu Cuenta
        </Text>

        <Text className=" text-center text-lg text-slate-500">
          Únete a nuestra comunidad y encuentra a tu nuevo mejor amigo hoy.
        </Text>
      </View>

      <View className="gap-y-6">
        <RegisterForm />
        <StandarButton text="Registrarse" />
      </View>

      <View className="relative">
        <View className="border border-slate-200 w-full " />
        <Text
          className="bg-slate-100 text-slate-500 absolute self-center-safe 
        -translate-y-3 px-2 rounded-xl uppercase "
        >
          O regístrare con
        </Text>
      </View>

      <SocialMediaButtons />

      <View className="flex flex-row gap-x-2 justify-center">
        <Text className="">¿Ya tienes cuenta?</Text>

        <Link href={"/auth/login"}>
          <Text className="text-primary-color underline">Iniciar Sesión</Text>
        </Link>
      </View>
    </View>
  );
}
