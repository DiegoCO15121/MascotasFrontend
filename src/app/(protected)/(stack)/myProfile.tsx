import MyProfileScreen from "@/presentation/myProfile/screen/MyProfileScreen";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function myProfile() {
  return (
    <SafeAreaView className="flex-1 ">
      <View className="w-11/12 mx-auto">
        <MyProfileScreen />
      </View>
    </SafeAreaView>
  );
}
