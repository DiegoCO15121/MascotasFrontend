import SecondarySpinner from "@/shared/loading/ui/SecondarySpinner";
import React from "react";
import { Pressable, Text, View } from "react-native";

type StandarButtonProps = {
  text: string;
  loadingText?: string;
  counter?: number;
  isLoading?: boolean;
  onPress?: () => void;
  disabled?: boolean
};

export default function StandarButton({
  text,
  onPress,
  loadingText,
  isLoading,
  counter,
  disabled = false
}: StandarButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{ position: "relative" }}
      disabled={isLoading || disabled}
    >
      {({ pressed }) => (
        <>
          <Text
            className={`bg-primary-color text-white  font-bold uppercase text-center px-6 py-4 rounded-4xl ${
              pressed || isLoading || disabled? "opacity-50" : ""
            }`}
            style={pressed ? { transform: [{ scale: 0.95 }] } : {}}
          >
            {!isLoading ? text : loadingText + " " + counter + "s"}
          </Text>

          {isLoading && (
            <View className="absolute inset-0 ">
              <SecondarySpinner size={0.5} />
            </View>
          )}
        </>
      )}
    </Pressable>
  );
}
