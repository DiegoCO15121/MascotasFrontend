import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, View } from "react-native";

type MyProfileButtonProps = {
  onPress: () => void;
  value: string | null
};

export default function MyProfileButton({ onPress, value }: MyProfileButtonProps) {
  return (
    <View
      className="size-15 bg-gray-300 rounded-full 
        outline-2 outline-primary-color outline-offset-1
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
          <FontAwesome name="user" size={24} color="#62748e" />
        )}
      </Pressable>
    </View>
  );
}
