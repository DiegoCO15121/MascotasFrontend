import { View, Text } from "react-native";
import React from "react";
import SpinnerView from "@/shared/loading/ui/SpinnerView";
import { SafeAreaView } from "react-native-safe-area-context";
import MyProfileButton from "../buttons/MyProfileButton";
import NotificationButton from "../buttons/NotificationButton";

export default function TabsNavigationHeader() {
  return (
    <View className="bg-white border-b border-slate-200 rounded-lg w-full">
      <SpinnerView />
      <SafeAreaView>
        <View className="flex flex-row w-full justify-between items-center px-5">
          <View className="flex-row items-center gap-x-4">
            <MyProfileButton value={null} />
            <Text className="text-slate-800 font-semibold">Usuario</Text>
          </View>

          <View>
            <NotificationButton />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
