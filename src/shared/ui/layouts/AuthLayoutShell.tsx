import SpinnerView from "@/shared/loading/ui/SpinnerView";
import React, { PropsWithChildren } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthLayoutShell({ children }: PropsWithChildren) {
  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      <SpinnerView />
      <ScrollView>
        <View className="w-11/12 self-center my-5">{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
