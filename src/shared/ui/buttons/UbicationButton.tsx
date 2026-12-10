import SecondarySpinner from "@/shared/loading/ui/SecondarySpinner";
import { View, Text, Pressable } from "react-native";
import React from "react";

type UbicationButtonProps = {
  label: string;
  currentLocation?: string;
  isLoading?: boolean;
  onPress?: () => void;
};

export default function UbicationButton({
  label,
  currentLocation,
  isLoading,
  onPress,
}: UbicationButtonProps) {
  return (
    <View className="gap-y-2">
      <Text className="text-slate-500 dark:text-neutral-400 font-bold">{label}</Text>
      <Pressable
        onPress={onPress}
        className="bg-slate-200 dark:bg-neutral-800 border border-slate-500 rounded-lg p-4 justify-center"
      >
        {!isLoading ? (
          <Text className="text-slate-700 dark:text-neutral-100 font-black text-center shrink">
            {currentLocation}
          </Text>
        ) : (
          <View className="flex-row">
            <SecondarySpinner size={0.25} />
          </View>
        )}
      </Pressable>

      <Text className="text-md text-primary-color text-center shrink">
        ¿Es correcta esta ubicación? Presiona para cambiarla
      </Text>
    </View>
  );
}
