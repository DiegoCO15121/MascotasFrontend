import { TouchableOpacity } from "react-native";
import React from "react";
import { FontAwesome } from "@expo/vector-icons";

type ArrowButtonProp = {
  onPress: () => void;
  right: boolean;
  size?: string;
  iconSize?: number
};

export default function ArrowButton({
  onPress,
  right,
  size = "size-14",
  iconSize = 24

}: ArrowButtonProp) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`${size} bg-primary-color rounded-full items-center justify-center`}
    >
      <FontAwesome
        name={right ? "arrow-right" : "arrow-left"}
        size={iconSize}
        color="white"
      />
    </TouchableOpacity>
  );
}
