import { Text, View } from "react-native";
import React from "react";
import { useController, useFormContext } from "react-hook-form";
import { CreatePostFormValuesType } from "../form/createPost.types";
import InputForm from "@/shared/ui/inputs/InputForm";
import ArrowButton from "@/shared/ui/buttons/ArrowButton";
import { useRouter } from "expo-router";
import InputSelect from "@/shared/ui/inputs/InputSelect";
import { petSex, postTypes } from "../data/createPost.data";

export default function StepOneScreen() {
  const { trigger, control } = useFormContext<CreatePostFormValuesType>();
  const {
    field: { onChange: onChangePostType, value: postTypeValue },
  } = useController({ control, name: "postType" });
  const {
    field: { onChange: onChangeSex, value: sexValue },
  } = useController({ control, name: "sex" });

  const router = useRouter();

  const handleNext = async () => {
    const valid = await trigger(["petName", "yearOfBirth", "sex", "postType"]);
    /* if (!valid) return; */
    router.replace("/posts/steps/stepTwo");
  };

  return (
    <View className="flex-1 gap-y-10 h-screen-safe mt-10">

        <Text className="text-center text-3xl font-bold text-primary-color uppercase">
          Crear Publicación
        </Text>

        <Text className="text-center text-xl font-bold text-slate-700 uppercase">
          Datos Generales de la Mascota
        </Text>

        <View className="gap-y-3">
          <InputSelect
            data={postTypes}
            onChange={onChangePostType}
            label="Tipo de publicación"
            value={postTypeValue}
          />

          <InputForm
            label="Nombre de la Mascota"
            name="petName"
            control={control}
            placeholder="Nombre de Mascota..."
            required="El nombre es obligatorio"
          />

          <InputForm
            label="Año de Nacimiento"
            name="yearOfBirth"
            control={control}
            placeholder="Ej. 2020"
            required="La fecha de nacimiento es obligatoria"
            keyboardType="number-pad"
          />

          <InputSelect
            data={petSex}
            label="Sexo"
            onChange={onChangeSex}
            value={sexValue}
          />
        </View>

        <View className="items-center">
          <ArrowButton
            onPress={handleNext}
            right
            size="size-20"
            iconSize={30}
          />
        </View>
      </View>

  );
}
