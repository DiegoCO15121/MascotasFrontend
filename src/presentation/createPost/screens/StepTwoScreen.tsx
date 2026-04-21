import { Text, View } from "react-native";
import React from "react";
import { useController, useFormContext } from "react-hook-form";
import { CreatePostFormValuesType } from "../form/createPost.types";
import InputSelect from "@/shared/ui/inputs/InputSelect";
import { petSize, petSterilized, petVaccinated } from "../data/createPost.data";
import InputForm from "@/shared/ui/inputs/InputForm";
import InputGroupRadios from "@/shared/ui/inputs/InputGroupRadios";
import ArrowButton from "@/shared/ui/buttons/ArrowButton";
import { useRouter } from "expo-router";

export default function StepTwoScreen() {
  const { trigger, control } = useFormContext<CreatePostFormValuesType>();
  const {
    field: { onChange: onChangeSize, value: valueSize },
  } = useController({ control, name: "size" });
  const {
    field: { onChange: onChangeSterilized, value: sterilizedValue },
  } = useController({ control, name: "isSterilized" });
  const {
    field: { onChange: onChangeVaccinated, value: vaccinatedValue },
  } = useController({ control, name: "isVaccinated" });
  const router = useRouter();

  const handleBack = () => {
    router.replace("/(protected)/(stack)/posts/steps/stepOne");
  };

  const handleNext = async () => {
    const valid = await trigger([
      "size",
      "color",
      "isSterilized",
      "isVaccinated",
      "description",
    ]);
    router.replace("/(protected)/(stack)/posts/steps/stepThree");
  };

  return (
    <View className="flex-1 gap-y-10 h-screen-safe mt-10">
      <Text className="text-center text-xl font-bold text-slate-700 uppercase shrink">
        Datos Específicos de la Mascota
      </Text>

      <View className="gap-y-3">
        <InputSelect
          data={petSize}
          label="Tamaño de la mascota"
          value={valueSize}
          onChange={onChangeSize}
        />

        <InputForm
          label="Color de la mascota"
          control={control}
          placeholder="Marrón"
          required="El color de la mascota es requerido"
          name="color"
        />

        <InputGroupRadios
          data={petSterilized}
          label="¿La mascota esta esterilizada?"
          defaultValue={sterilizedValue}
          onChange={onChangeSterilized}
        />

        <InputGroupRadios
          data={petVaccinated}
          label="¿La mascota esta vacunada?"
          defaultValue={vaccinatedValue}
          onChange={onChangeVaccinated}
        />

        <InputForm
          label="Description"
          control={control}
          placeholder="Mi mascota es..."
          name="description"
          textArea
        />
      </View>

      <View className="items-center flex-row  justify-center gap-x-20">
        <ArrowButton
          onPress={handleBack}
          right={false}
          size="size-20"
          iconSize={30}
        />
        <ArrowButton onPress={handleNext} right size="size-20" iconSize={30} />
      </View>
    </View>
  );
}
