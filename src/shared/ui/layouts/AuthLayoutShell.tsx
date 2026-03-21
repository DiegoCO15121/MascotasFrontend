import React, { PropsWithChildren } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthLayoutShell({ children }: PropsWithChildren) {
  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      <ScrollView
      /* contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true} */
      >
        <View className="w-11/12 self-center">{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
