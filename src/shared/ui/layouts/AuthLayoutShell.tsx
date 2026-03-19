import React, { PropsWithChildren } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthLayoutShell({ children }: PropsWithChildren) {
  return (
    <View className="bg-slate-100 ">
      <View className="w-11/12 mx-auto">
        <SafeAreaView>{children}</SafeAreaView>
      </View>
    </View>
  );
}
