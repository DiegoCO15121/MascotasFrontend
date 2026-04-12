import { View, Text, ScrollView } from "react-native";
import React, { PropsWithChildren } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import SpinnerView from "@/shared/loading/ui/SpinnerView";

export default function GlobalAppLayout({ children }: PropsWithChildren) {
  return (
    <ScrollView /* className="flex-1"  */>
      <View className="flex-1 bg-slate-100">
        <SafeAreaView>
          <SpinnerView />

          <View className="w-11/12 self-center ">{children}</View>
        </SafeAreaView>
      </View>
    </ScrollView>
  );
}
