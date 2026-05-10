import { View, Text, ScrollView } from "react-native";
import React, { PropsWithChildren } from "react";
import { Progress, ProgressFilledTrack } from "@/shared/ui/gluestack/progress";
import { useRequestProgress } from "../store/request.store";

export default function RequestLayout({ children }: PropsWithChildren) {
  const { progress } = useRequestProgress();
  return (
    <View className="my-10 gap-y-10">
      <Text className="text-3xl text-slate-700 font-bold">
        Solicita Adopción
      </Text>

      <Progress
        value={progress}
        orientation="horizontal"
        className="bg-slate-300"
      >
        <ProgressFilledTrack className="bg-primary-color" />
      </Progress>

      <ScrollView>{children}</ScrollView>
    </View>
  );
}
