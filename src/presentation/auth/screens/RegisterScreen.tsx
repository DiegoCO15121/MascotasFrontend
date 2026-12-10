import {
  SocialMediaButtons,
  StandarButton,
  ArrowButton,
} from "@/shared/ui/buttons";
import StepOne from "../components/register/StepOne";
import StepTwo from "../components/register/StepTwo";
import { useRegisterForm } from "../hooks/register/useRegisterForm";
import { Link } from "expo-router";
import { FormProvider } from "react-hook-form";
import { Animated, Dimensions, ScrollView, Text, View } from "react-native";
import React, { useRef, useState } from "react";

const { width } = Dimensions.get("window");

export default function RegisterScreen() {
  const { methods, validateStep1, submit } = useRegisterForm();
  const [step, setStep] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;

  const goToStep = (nextStep: number) => {
    Animated.timing(translateX, {
      toValue: -width * nextStep,
      duration: 300,
      useNativeDriver: true,
    }).start();

    setStep(nextStep);
  };

  const handleNext = async () => {
    const valid = await validateStep1();
    if (valid) goToStep(1);
  };

  return (
    <FormProvider {...methods}>
      <ScrollView>
        <View className="flex-1 gap-y-10 my-10">
          <View className="gap-y-3 ">
            <Text className="text-3xl text-center font-bold text-slate-700 dark:text-neutral-100">
              Crea tu Cuenta
            </Text>

            <Text className=" text-center text-lg text-slate-500 dark:text-neutral-400">
              Únete a nuestra comunidad y encuentra a tu nuevo mejor amigo hoy.
            </Text>
          </View>

          <Animated.View
            style={{
              flexDirection: "row",
              width: width * 2,
              transform: [{ translateX }],
            }}
          >
            <View style={{ width }} className="pr-10">
              {step === 0 && <StepOne />}
            </View>

            <View style={{ width }} className="pr-10 gap-y-5">
              {step === 1 && <StepTwo />}
              <StandarButton text="Crear Cuenta" onPress={submit} />
            </View>
          </Animated.View>

          <View className="items-center">
            <ArrowButton
              onPress={step === 0 ? handleNext : () => goToStep(0)}
              right={step === 0}
            />
          </View>

          <View className="gap-y-10">
            {/* <View className="relative">
              <View className="border border-slate-200 dark:border-neutral-800 w-full " />
              <Text
                className="bg-slate-100 dark:bg-neutral-950 text-slate-500 dark:text-neutral-400 absolute self-center-safe 
                        -translate-y-3 px-2 rounded-xl uppercase "
              >
                O regístrare con
              </Text>
            </View>

            <SocialMediaButtons /> */}

            <View className="flex flex-row gap-x-2 justify-center">
              <Text className="">¿Ya tienes cuenta?</Text>

              <Link href={"/auth/login"}>
                <Text className="text-primary-color underline">
                  Iniciar Sesión
                </Text>
              </Link>
            </View>
          </View>
        </View>
      </ScrollView>
    </FormProvider>
  );
}
