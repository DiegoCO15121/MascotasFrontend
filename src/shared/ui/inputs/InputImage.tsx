import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, Text, View } from "react-native";

const variants = { circle: "rounded-full size-30", square: "h-60 w-70" };

type InputImageProps = {
  value?: string | null;
  onPress: () => void;
  variant?: keyof typeof variants;
  isProfilePicture?: boolean;
};

export default function InputImage({
  value,
  onPress,
  variant = "circle",
  isProfilePicture = true,
}: InputImageProps) {

  return (
    <View className="gap-y-3">
      <View
        className={`bg-gray-300 dark:bg-neutral-700  mx-auto 
        outline-4 outline-dashed outline-slate-500 outline-offset-3 
        overflow-hidden ${variants[variant]}`}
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

      <Text className="text-center text-lg text-slate-500 dark:text-neutral-400 font-bold">
        {!value
          ? isProfilePicture
            ? "Sube tu Foto de Perfil"
            : "Sube foto de tu mascota"
          : "Presiona para cambiar imagen"}
      </Text>
    </View>
  );
}
