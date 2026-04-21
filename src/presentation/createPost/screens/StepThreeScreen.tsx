import { ScrollView, Text, View } from "react-native";
import React from "react";
import InputImage from "@/shared/ui/inputs/InputImage";
import StandarButton from "@/shared/ui/buttons/StandarButton";
import ArrowButton from "@/shared/ui/buttons/ArrowButton";
import { useRouter } from "expo-router";
import UbicationButton from "@/shared/ui/buttons/UbicationButton";
import { useFormContext } from "react-hook-form";
import { CreatePostFormValuesType } from "../form/createPost.types";

export default function StepThreeScreen() {
  const router = useRouter();
  const handleBack = () => {
    router.replace("/(protected)/(stack)/posts/steps/stepTwo");
  };
  const { getValues } = useFormContext<CreatePostFormValuesType>();

  const postType = getValues("postType");

  return (
    <View className="flex-1 gap-y-10 h-screen-safe mt-10">
      <Text className="text-center text-xl font-bold text-slate-700 uppercase shrink">
        Datos Específicos de la publicación
      </Text>

      <View className="">
        <ScrollView horizontal>
          <View className="flex-row gap-x-15 h-full p-3">
            <InputImage
              onPress={() => {}}
              variant="square"
              isProfilePicture={false}
            />
            <InputImage
              onPress={() => {}}
              variant="square"
              isProfilePicture={false}
            />
          </View>
        </ScrollView>
      </View>

      <UbicationButton
        label={
          postType === "lost"
            ? "Última Ubicación de la Mascota"
            : "Ubicación de adoción"
        }
      />

      <StandarButton text="Crear Publicación" />

      <View className="items-center">
        <ArrowButton
          onPress={handleBack}
          right={false}
          size="size-20"
          iconSize={30}
        />
      </View>
    </View>
  );
}
