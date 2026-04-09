import { View, Text } from "react-native";
import React from "react";

export default function MiniCard() {
  return (
    <View className="bg-white rounded-xl relative">
      <View className="h-60 w-80 bg-slate-500 rounded-b-lg rounded-t-xl" />

      {/* Falta implementar un spinner de carga para la imagen */}

      <View className="absolute bg-red-500 rounded-l-lg py-1 px-4 right-0 top-7">
        <Text className="text-white font-black text-center">Perdido</Text>
      </View>


      <View className="flex gap-y-2 p-2">
        <Text className="text-slate-700 font-semibold">Perro Foca</Text>
        <Text className="text-slate-500">Ultima vez visto en: Reyes Etla </Text>
      </View>
    </View>
  );
}
