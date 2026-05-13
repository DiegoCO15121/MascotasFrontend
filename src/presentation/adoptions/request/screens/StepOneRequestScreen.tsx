import { View } from "react-native";
import React, { useEffect } from "react";
import { useRequestProgress } from "../store/request.store";
import RadioCircleInput from "../components/RadioCircleInput";
import { useFormContext, useWatch } from "react-hook-form";
import { RequestFormType } from "../form/request.types";
import RadioIconCard from "../components/RadioIconCard";
import { isOwnedItems } from "../data/isOwnedItems";
import { allowsPetsItems } from "../data/allowsPetsItems";
import { hasChildrenItems } from "../data/hasChildrenItems";
import { ArrowButton } from "@/shared/ui/buttons";
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router/build/hooks";

export default function StepOneRequestScreen() {
  const router = useRouter();
  const { setProgress } = useRequestProgress();
  const { control, trigger } = useFormContext<RequestFormType>();
  const { postId } = useLocalSearchParams();

  const isOwnedValue = useWatch({ control, name: "isOwned" });

  useEffect(() => {
    setProgress(0);
  }, []);

  const handleNextStep = async () => {
    const isValid = await trigger([
      "housingType",
      "isOwned",
      "allowsPets",
      "hasChildren",
    ]);

    if (!isValid) return;

    router.push(`/adoption/request/${postId}/stepTwoRequest`);
  };

  return (
    <View className="gap-y-8">
      <RadioCircleInput
        control={control}
        label="Tipo de Residencia"
        name="housingType"
        required="El tipo de residencia es requerida"
      />

      <RadioIconCard
        control={control}
        label="¿La propiedad es suya?"
        name="isOwned"
        items={isOwnedItems}
        required="Seleccione una de las dos opciones"
      />

      {isOwnedValue !== "true" && (
        <RadioIconCard
          control={control}
          label="¿En la propiedad se permiten mascotas?"
          name="allowsPets"
          items={allowsPetsItems}
          required="Seleccione una de las dos opciones"
        />
      )}

      <RadioIconCard
        control={control}
        label="¿Tiene hijos?"
        name="hasChildren"
        items={hasChildrenItems}
        required="Seleccione una de las dos opciones"
      />

      <View className="items-center">
        <ArrowButton right onPress={handleNextStep} size="size-16" />
      </View>
    </View>
  );
}
