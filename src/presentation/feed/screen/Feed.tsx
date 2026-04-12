import { View, ScrollView } from "react-native";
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
