import { View, Text } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

type Props = {
  isMyPosts?: boolean;
};

export default function EmptyPosts({ isMyPosts = false }: Props) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-20">
    
      <View className="bg-sky-50 rounded-full p-7 mb-6">
        <Ionicons
          name={isMyPosts ? "newspaper-outline" : "search-outline"}
          size={52}
          color="#38bdf8"
        />
      </View>

      <Text className="text-slate-700 dark:text-neutral-100 font-bold text-xl text-center mb-2">
        {isMyPosts ? "Sin publicaciones aún" : "No encontramos nada"}
      </Text>

      <Text className="text-slate-400 text-sm text-center leading-5 max-w-xs">
        {isMyPosts
          ? "Cuando publiques una mascota perdida o encontrada, aparecerá aquí."
          : "Intenta ajustar los filtros o vuelve más tarde para ver nuevas publicaciones."}
      </Text>

      <View className="flex-row gap-x-1.5 mt-8">
        <View className="size-1.5 rounded-full bg-sky-200" />
        <View className="size-1.5 rounded-full bg-sky-300" />
        <View className="size-1.5 rounded-full bg-sky-200" />
      </View>
    </View>
  );
}