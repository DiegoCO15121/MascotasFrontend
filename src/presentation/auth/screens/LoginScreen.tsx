import { SocialMediaButtons } from "@/shared/ui/buttons";
import LoginForm from "../components/LoginForm";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";

export default function LoginScreen() {
  return (
    <View className="gap-y-10">
      <View className="gap-y-7 mt-10">
        <Text className="text-3xl text-center font-bold text-slate-700 dark:text-neutral-100">
          ¡Bienvenido de nuevo!
        </Text>

        <View className="mx-auto">
          <Image
            source={require("../../../../assets/appImages/logo.png")}
            style={{ width: 300, height: 150 }}
          />
        </View>

        <Text className=" text-2xl text-center text-slate-700 dark:text-neutral-100">
          Adopta a un amigo peludo
        </Text>
      </View>

      <View className="gap-y-6">
        <LoginForm />
      </View>

      {/* <View className="relative">
        <View className="border border-slate-200 dark:border-neutral-800 w-full " />
        <Text
          className="bg-slate-100 dark:bg-neutral-950 text-slate-500 dark:text-neutral-400 absolute self-center-safe 
        -translate-y-3 px-2 rounded-xl uppercase "
        >
          O continúa con
        </Text>
      </View>

      <SocialMediaButtons /> */}

      <View className="flex flex-row gap-x-2 justify-center">
        <Text className="text-slate-700 dark:text-neutral-100">¿No tienes una cuenta?</Text>

        <Link href={"/auth/register"}>
          <Text className="text-primary-color underline">Crear Cuenta</Text>
        </Link>
      </View>
    </View>
  );
}
