import React from "react";
import { Pressable, Text } from "react-native";

type StandarButtonProps = {
  text: string;
  onPress?: () => void;
};

export default function StandarButton({ text, onPress }: StandarButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className="bg-primary-color rounded-4xl px-6 py-4"
    >
      <Text className="text-white font-bold uppercase text-center">{text}</Text>
    </Pressable>
  );
}
