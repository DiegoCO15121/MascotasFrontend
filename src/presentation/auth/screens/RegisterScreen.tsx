import SocialMediaButtons from "@/shared/ui/buttons/SocialMediaButtons";
import { FontAwesome } from "@expo/vector-icons";
import { Link } from "expo-router";
import React, { useRef, useState } from "react";
import { FormProvider } from "react-hook-form";
import {
  Animated,
  Dimensions,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import StepOne from "../components/register/StepOne";
import StepTwo from "../components/register/StepTwo";
import { useRegisterForm } from "../hooks/register/useRegisterForm";
import StandarButton from "@/shared/ui/buttons/StandarButton";
import ArrowButton from "@/shared/ui/buttons/ArrowButton";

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
      <View className="flex-1 gap-y-10">
        <View className="gap-y-3 mt-10">
          <Text className="text-3xl text-center font-bold text-slate-700">
            Crea tu Cuenta
          </Text>

          <Text className=" text-center text-lg text-slate-500">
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
          {/* <TouchableOpacity
            onPress={step === 0 ? handleNext : () => goToStep(0)}
            className="w-14 h-14 bg-primary-color rounded-full items-center justify-center"
          >
            <FontAwesome
              name={step === 0 ? "arrow-right" : "arrow-left"}
              size={24}
              color="white"
            />
          </TouchableOpacity> */}

          <ArrowButton
            onPress={step === 0 ? handleNext : () => goToStep(0)}
            right={step === 0}
          />
        </View>

        <View className="gap-y-10">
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
              <Text className="text-primary-color underline">
                Iniciar Sesión
              </Text>
            </Link>
          </View>
        </View>
      </View>
    </FormProvider>
  );
}
