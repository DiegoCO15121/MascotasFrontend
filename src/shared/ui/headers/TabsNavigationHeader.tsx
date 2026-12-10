import { View, Text } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import NotificationButton from "../buttons/NotificationButton";
import ThemeToggleButton from "../buttons/ThemeToggleButton";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import LogoutButton from "@/presentation/auth/components/logout/LogoutButton";

export default function TabsNavigationHeader() {
  return (
    <View className="bg-white dark:bg-neutral-900 border-b border-slate-200 dark:border-neutral-800 rounded-2xl shadow-lg shadow-blue-200 w-full">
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
            <ThemeToggleButton />
            <NotificationButton />
            <LogoutButton />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
