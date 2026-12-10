import { View, ScrollView } from "react-native";
import React, { PropsWithChildren } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function GlobalAppLayout({ children }: PropsWithChildren) {
  return (
      <View className="flex-1 bg-slate-100 dark:bg-neutral-950">
        <SafeAreaView style={{flex: 1}}>
          <View className="w-11/12 self-center flex-1" style={{flex: 1}}>{children}</View>
        </SafeAreaView>
      </View>
    
  );
}
 