import { View, Text } from "react-native";
import React from "react";

type PetDetailCardProps = {
  title: string;
  data: string;
};

export default function PetDetailCard({ title, data }: PetDetailCardProps) {
  return (
    <View className="bg-slate-100 rounded-lg gap-y-3 p-5 flex-1">
      <Text className="text-slate-500">{title}</Text>
      <Text className="text-slate-700 font-semibold">{data}</Text>
    </View>
  );
}
