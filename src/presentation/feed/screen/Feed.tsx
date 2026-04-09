import { View, ScrollView } from "react-native";
import React from "react";
import InputSearch from "@/shared/ui/inputs/InputSearch";
import MiniCard from "@/shared/ui/cards/MiniCard";
import LoaderCard from "@/shared/ui/cards/LoaderCard";

export default function Feed() {
  return (
    <View className="flex-1 gap-y-10 bg-slate">
      <InputSearch />

      

      <ScrollView horizontal>
        <View className="flex flex-row gap-x-5 py-1">
          <LoaderCard />
          <MiniCard />
          <MiniCard />
          <MiniCard />
         
        </View>
      </ScrollView>
    </View>
  );
}
