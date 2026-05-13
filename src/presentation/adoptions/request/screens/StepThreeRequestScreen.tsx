import { View } from "react-native";
import React, { useEffect } from "react";
import { ArrowButton, StandarButton } from "@/shared/ui/buttons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRequestProgress } from "../store/request.store";
import RadioIconCard from "../components/RadioIconCard";
import { useFormContext } from "react-hook-form";
import { RequestFormType } from "../form/request.types";
import { petStayLocationItems } from "../data/petStayLocation";
import { InputForm } from "@/shared/ui/inputs";
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/shared/ui/gluestack/checkbox";
import { Feather } from "@expo/vector-icons";
import { useCreateAdoptionRequestForm } from "../hooks/useCreateAdoptionRequestForm";

export default function StepThreeRequestScreen() {
  const router = useRouter();
  const { setProgress } = useRequestProgress();
  const { control } = useFormContext<RequestFormType>();
  const { valueAcceptsVisitis, onChangeAcceptsVisitis, submit } =
    useCreateAdoptionRequestForm();
  const { postId } = useLocalSearchParams();

  useEffect(() => {
    setProgress(66.66);
  }, []);

  const handleSubmitRequest = () => {
    setProgress(100);
    submit();
  };

  return (
    <View className="gap-y-10">
      <View className="gap-y-8">
        <RadioIconCard
          name="petStayLocation"
          label="¿Dónde la mascota pasará la mayor parte del tiempo?"
          control={control}
          items={petStayLocationItems}
          required="La ubicación de la mascota es requerida"
        />

        <InputForm
          name="hoursAlone"
          label="¿Aproxímadamente cuantas horas pasará sola la mascota?"
          control={control}
          placeholder="2 hrs"
          keyboardType="decimal-pad"
          required="Las horas son requeridas"
        />

        <InputForm
          name="travelPlan"
          label="En caso de viaje, ¿tienes algún plan de cuidado para la mascota?"
          control={control}
          placeholder="¿Qué pasa con la mascota si vas de viaje o te mudas? Describe tu plan para su cuidado"
          textArea
          required="El plan de cuidado es requerido"
        />

        <View className="rounded-xl bg-primary-color/20 p-4 ">
          <Checkbox
          value="accepts-visits"
            isChecked={valueAcceptsVisitis}
            onChange={onChangeAcceptsVisitis}
            className="items-start gap-x-4"
          >
            <CheckboxIndicator className="mt-1">
              <CheckboxIcon
                as={() => (
                  <Feather name="check-square" size={20} color="#80c8ed" />
                )}
              />
            </CheckboxIndicator>
            <CheckboxLabel className="text-justify shrink text-md">
              Estoy de acuerdo con tener visitas de seguimiento de parte de
              algun representante de la mascota. Entiendo que estas visitas
              serán agendadas con anticipación para asegurar el bien de la
              mascota y la adaptacion a su nuevo entorno.
            </CheckboxLabel>
          </Checkbox>
        </View>
      </View>

      <View>
        <StandarButton
          text="Mandar solicitud de adopción"
          onPress={handleSubmitRequest}
        />
      </View>

      <View className="flex-row justify-center">
        <ArrowButton
          onPress={() =>
            router.replace(`/adoption/request/${postId}/stepTwoRequest`)
          }
          right={false}
          size="size-16"
        />
      </View>
    </View>
  );
}
