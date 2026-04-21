import { View, Text, Pressable } from "react-native";
import React from "react";

type UbicationButtonProps = {
  label: string;
  currentLocation?: string;
};

export default function UbicationButton({
  label,
  currentLocation,
}: UbicationButtonProps) {
  return (
    <View className="gap-y-2">
      <Text className="text-slate-500 font-bold">{label}</Text>
      <Pressable className="bg-slate-200 border border-slate-500 rounded-lg p-4 justify-center">
        <Text className="text-slate-700 font-black">
          {currentLocation
            ? currentLocation
            : "Presiona para proporcionar tu ubicación"}
        </Text>
      </Pressable>
    </View>
  );
}
