import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

type InputImageProps = {
  value?: string | null;
  onPress: () => void;
};

export default function InputImage({ value, onPress }: InputImageProps) {
  return (
    <View className="gap-y-3">
      <View
        className="h-30 w-30 bg-gray-300 rounded-full mx-auto 
        outline-4 outline-dashed outline-slate-500 outline-offset-3 
        overflow-hidden"
      >
        <Pressable
          className="w-full h-full flex justify-center items-center"
          onPress={onPress}
        >
          {value ? (
            <Image
              source={{ uri: value }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <FontAwesome name="camera" size={24} color="#62748e" />
          )}
        </Pressable>
      </View>

      <Text className="text-center text-lg text-slate-500 font-bold">
        {!value
          ? "Sube tu Foto de Perfil "
          : "Presiona para cargar otra imagen"}
      </Text>
    </View>
  );
}
