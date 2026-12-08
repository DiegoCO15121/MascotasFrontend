import { View, Text, ScrollView } from "react-native";
import React, { PropsWithChildren } from "react";
import { Progress, ProgressFilledTrack } from "@/shared/ui/gluestack/progress";
import { useRequestProgress } from "../store/request.store";
import { FormProvider, useForm } from "react-hook-form";
import { RequestFormType } from "../form/request.types";
import { RequestFormDefaultValues } from "../form/request.default";

export default function RequestLayout({ children }: PropsWithChildren) {
  const { progress } = useRequestProgress();
  const methods = useForm<RequestFormType>({
    defaultValues: RequestFormDefaultValues,
  });

  return (
    <View className="my-10 gap-y-10 flex-1">
      <Text className="text-3xl text-slate-700 dark:text-neutral-100 font-bold">
        Solicita Adopción
      </Text>

      <Progress
        value={progress}
        orientation="horizontal"
        className="bg-slate-300 dark:bg-neutral-700"
      >
        <ProgressFilledTrack className="bg-primary-color" />
      </Progress>

      <ScrollView>
        <View className="gap-y-10 flex-1">
          <View className="flex-row gap-x-4 items-center">
            <Text
              className="text-primary-color bg-primary-color/25 px-4 py-2 text-center 
        rounded-full font-black"
            >
              {progress === 0 ? "1" : progress === 33.33 ? "2" : "3"}
            </Text>
            <Text className="text-slate-700 dark:text-neutral-100 font-bold text-2xl">
              {progress === 0
                ? "Entorno y Hogar"
                : progress === 33.33
                  ? "Estilo de Vida"
                  : "Cuidado y Responsabilidad"}
            </Text>
          </View>

          <FormProvider {...methods}>{children}</FormProvider>
        </View>
      </ScrollView>
    </View>
  );
}
