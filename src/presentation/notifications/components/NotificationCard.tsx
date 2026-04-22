    import { View, Text } from "react-native";
import React from "react";
import Entypo from "@expo/vector-icons/Entypo";

export default function NotificationCard() {
  return (
    <View
      className="border-l-3 rounded-xl p-5 border-primary-color bg-primary-color/30 flex-row
          gap-x-6 items-center"
    >
      <View className="bg-primary-color/35 rounded-full p-2">
        <Entypo name="megaphone" size={35} color="#80c8ed" />
      </View>

      <View className="gap-y-3  flex-1">
        <Text className="text-2xl font-bold text-slate-700">
          Petición Aceptada
        </Text>
        <Text className="shrink text-slate-700">
          Melvin Potter te ha aceptado la solicitud de adopción.
        </Text>
      </View>
    </View>
  );
}