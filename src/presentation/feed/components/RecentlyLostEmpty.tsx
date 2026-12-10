import { View, Text } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function RecentlyLostEmpty() {
  return (
    <View className="items-center justify-center py-8 px-6 gap-y-2">
      <View className="bg-red-50 rounded-full p-4 mb-1">
        <Ionicons name="alert-circle-outline" size={28} color="#f87171" />
      </View>
      <Text className="text-slate-600 dark:text-neutral-400 font-semibold text-base text-center">
        Sin urgencias recientes
      </Text>
      <Text className="text-slate-400 text-xs text-center leading-4 max-w-xs">
        No hay mascotas reportadas como perdidas recientemente.
      </Text>
    </View>
  );
}