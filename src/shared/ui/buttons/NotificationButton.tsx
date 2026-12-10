import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, View } from "react-native";

export default function NotificationButton() {
  const router = useRouter();
  return (
    <View
      className="size-12 bg-gray-300 dark:bg-neutral-700 rounded-full 
        overflow-hidden"
    >
      <Pressable
        className="w-full h-full flex justify-center items-center"
        onPress={() => router.navigate("/(protected)/(stack)/notifications")}
      >
        <FontAwesome name="bell" size={22} color="#62748e" />
      </Pressable>
    </View>
  );
}
