import { View, ScrollView, Text } from "react-native";
import React from "react";
import InputSearch from "@/shared/ui/inputs/InputSearch";
import MiniCard from "@/shared/ui/cards/MiniCard";
import LoaderCard from "@/shared/ui/cards/LoaderCard";
import SummaryCard from "@/shared/ui/cards/SummaryCard";

export default function Feed() {
  return (
    <View className="gap-y-10 ">
      <View className="fixed z-50">
        <InputSearch />
      </View>

      <View className="gap-y-5">
        <View className="gap-y-2">
          <Text className="bg-red-200 rounded-full py-1 px-3  
          text-red-800 font-bold max-w-3/12 text-center">
            Urgencia
          </Text>
          <Text className="text-xl font-semibold text-slate-700">Recientemente Pérdidos</Text>
        </View>

        <ScrollView horizontal>
          {/* Cambiar por flatList */}
          <View className="flex flex-row gap-x-5 py-1 h-80">
            <View className="h-auto w-80">
              <LoaderCard />
            </View>
            <MiniCard />
            <MiniCard />
            <MiniCard />
          </View>
        </ScrollView>
      </View>

      <View className="border border-slate-200 w-full" />

      {/* Cambiar por flatlist */}
      <View className="gap-y-15">
        <SummaryCard />
        <View className=" w-full h-80">
          <LoaderCard />
        </View>
        <SummaryCard />
        <SummaryCard />
      </View>
    </View>
  );
}
