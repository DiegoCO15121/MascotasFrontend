import { View } from "react-native";
import RadioIconCard from "../components/RadioIconCard";
import { useFormContext, useWatch } from "react-hook-form";
import { RequestFormType } from "../form/request.types";
import { hasAllergiesItems } from "../data/hasAllergiesItems";
import { InputForm } from "@/shared/ui/inputs";
import { hasOtherPetsItems } from "../data/hasOtherPetsItems";
import { ArrowButton } from "@/shared/ui/buttons";
import { useRouter } from "expo-router";
import { useRequestProgress } from "../store/request.store";
import { useEffect } from "react";

export default function StepTwoRequestScreen() {
  const router = useRouter();
  const { control, trigger } = useFormContext<RequestFormType>();
  const { setProgress } = useRequestProgress();

  const hasAllergiesValue = useWatch<RequestFormType>({
    control,
    name: "hasAllergies",
  });
  const hasOtherPetsValue = useWatch<RequestFormType>({
    control,
    name: "hasOtherPets",
  });

  useEffect(() => {
      setProgress(33.33);
    }, []);

  const handleNext = async () => {
    const valid = await trigger([
      'hasAllergies',
      'allergyDetails',
      'hasOtherPets',
      'otherPetsDetails'
    ]);
    if (!valid) return;
    router.replace("/adoption/request/123/stepThreeRequest");
  };

  return (
    <View className="gap-y-8 flex-1">
      <RadioIconCard
        control={control}
        name="hasAllergies"
        label="¿Tiene Alergias?"
        items={hasAllergiesItems}
        required="Seleccione una de las dos opciones"
      />

      {hasAllergiesValue === "yes" && (
        <InputForm
          label="Detalles de Alergias"
          name="allergyDetails"
          control={control}
          textArea
          placeholder="Describe tus alergias"
        />
      )}

      <RadioIconCard
        control={control}
        name="hasOtherPets"
        label="¿Tiene Otras Mascotas?"
        items={hasOtherPetsItems}
        required="Seleccione una de las dos opciones"
      />

      {hasOtherPetsValue === "yes" && (
        <InputForm
          label="Detalles de tus Mascotas"
          name="otherPetsDetails"
          control={control}
          textArea
          placeholder="Describe el comportamiento de tus mascotas"
        />
      )}

      <View className="flex-row justify-center gap-x-20">
        <ArrowButton
          onPress={() => router.push('/adoption/request/123/stepOneRequest')}
          right={false}
          size="size-16"
        />
        <ArrowButton onPress={handleNext} right size="size-16" />
      </View>
    </View>
  );
}
