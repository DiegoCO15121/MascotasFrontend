import { View, ScrollView } from "react-native";
import React, { PropsWithChildren } from "react";
import SpinnerView from "@/shared/loading/ui/SpinnerView";

export default function AppLayoutShell({ children }: PropsWithChildren) {
  return (
    <>
      <SpinnerView />

      <View className="bg-slate-100 flex-1">
        {/* <ScrollView> */}
          <View className="w-11/12 self-center my-5">{children}</View>
       {/*  </ScrollView> */}
      </View>
    </>
  );
}
