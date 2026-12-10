import { TouchableOpacity } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

import React from "react";
import { useRouter } from "expo-router";

export default function CustomTabBarButton() {
  const router = useRouter();

  return (
    <TouchableOpacity
      className="absolute -top-6 left-3 justify-center items-center"
      onPress={() => router.push("/(protected)/(stack)/posts/steps/stepOne")}
    >
      <Ionicons name="add-circle" size={63} color="#80c8ed" />
    </TouchableOpacity>
  );
}
