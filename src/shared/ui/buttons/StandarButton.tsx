import React from "react";
import { Pressable, Text } from "react-native";

type StandarButtonProps = {
  text: string;
  onPress?: () => void;
};

export default function StandarButton({ text, onPress }: StandarButtonProps) {
  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => (
        <Text
          className={`bg-primary-color text-white font-bold uppercase text-center px-6 py-4 rounded-4xl ${
            pressed ? "opacity-90" : ""
          }`}
          style={pressed ? { transform: [{ scale: 0.95 }] } : {}}
        >
          {text}
        </Text>
      )}
    </Pressable>
  );
}
