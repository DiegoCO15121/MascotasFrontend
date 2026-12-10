import { View, Text } from "react-native";
import React from "react";

export default function EmptyState({ isMyRequest }: { isMyRequest: boolean }) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-20 gap-4 h-60">
      
      <View className="w-24 h-24 rounded-full bg-amber-100 items-center justify-center mb-2">
        <Text className="text-5xl">{isMyRequest ? "🐾" : "📭"}</Text>
      </View>

    
      <Text className="text-xl font-bold text-gray-800 dark:text-neutral-100 text-center">
        {isMyRequest
          ? "Aún no has hecho solicitudes"
          : "No tienes aplicaciones recibidas"}
      </Text>

      
      <Text className="text-sm text-gray-400 text-center leading-5">
        {isMyRequest
          ? "Cuando envíes una solicitud de adopción, aparecerá aquí."
          : "Cuando alguien quiera adoptar a tu peludo, aparecerá aquí."}
      </Text>
    </View>
  );
}
