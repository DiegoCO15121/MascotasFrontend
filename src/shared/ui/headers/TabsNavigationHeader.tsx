import { View, Text } from "react-native";
import React from "react";
import SpinnerView from "@/shared/loading/ui/SpinnerView";
import { SafeAreaView } from "react-native-safe-area-context";
import NotificationButton from "../buttons/NotificationButton";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import LogoutButton from "@/presentation/auth/components/logout/LogoutButton";

export default function TabsNavigationHeader() {
  return (
    <View className="bg-white border-b border-slate-200 rounded-2xl shadow-lg shadow-blue-200 w-full">
      <SpinnerView />
      <SafeAreaView>
        <View className="flex flex-row w-full justify-between items-center px-5">
          <View className="flex-row items-center">
            <Text className="text-primary-color uppercase text-xl font-bold">
              Masc
              <FontAwesome5 name="paw" size={20} color="#80c8ed" />
              tas
            </Text>
          </View>

          <View className="flex-row items-center gap-x-5">
            <NotificationButton />
            <LogoutButton />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
