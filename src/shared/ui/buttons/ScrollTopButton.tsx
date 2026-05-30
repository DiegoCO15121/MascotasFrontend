import { Pressable } from "react-native";
import React from "react";
import { FontAwesome } from "@expo/vector-icons";

type ScrollTopButtonType = {
  scrollToTop: () => void;
};

export default function ScrollTopButton({ scrollToTop }: ScrollTopButtonType) {
  return (
    <Pressable
      onPress={scrollToTop}
      className="bg-primary-color rounded-full p-4 absolute bottom-6 right-0 items-center 
      justify-center"
    >
      <FontAwesome name="arrow-up" size={35} color="#fff" />
    </Pressable>
  );
}