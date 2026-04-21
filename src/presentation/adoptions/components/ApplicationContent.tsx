import { View, Text } from "react-native";
import React from "react";
import AdoptionCard from "./AdoptionCard";

export default function ApplicationContent() {
  return (
    <View className="gap-y-10">
      <AdoptionCard isRequest={false} />
      <AdoptionCard isRequest={false} />
      <AdoptionCard isRequest={false} />
    </View>
  );
}
