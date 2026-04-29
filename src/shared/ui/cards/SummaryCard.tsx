import { useRouter } from "expo-router";
import React from "react";
import { View, Text, Pressable } from "react-native";

type SummaryCardProps = {
  id: string
}

export default function SummaryCard() {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.push('/posts/detail/1')}>
      <View className="bg-white rounded-xl">
      <View className="bg-slate-700 w-full h-70 rounded-t-xl rounded-b-lg" />

      <View className="flex-row justify-between items-center p-3">
        <View>
          <Text>Perro Foca de omar</Text>

          <View className="flex-row items-center gap-x-3">
            <Text>Raza: FocaPerro</Text>
            <Text>8 meses</Text>
          </View>
        </View>

        <View>
          <Text className="px-3 py-1 bg-yellow-600/50 text-yellow-900 rounded-xl">
            Adoptame
          </Text>
        </View>
      </View>
    </View>
    </Pressable>
  );
}
