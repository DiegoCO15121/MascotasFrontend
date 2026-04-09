import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, View } from "react-native";

type NotificationButtonProps = {
  onPress: () => void;
};

export default function NotificationButton({
  onPress,
}: NotificationButtonProps) {
  return (
    <View
      className="size-12 bg-gray-300 rounded-full 
        overflow-hidden"
    >
      <Pressable
        className="w-full h-full flex justify-center items-center"
        onPress={onPress}
      >
        <FontAwesome name="bell" size={22} color="#62748e" />
      </Pressable>
    </View>
  );
}
