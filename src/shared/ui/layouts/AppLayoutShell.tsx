import { View } from "react-native";
import React, { PropsWithChildren } from "react";

export default function AppLayoutShell({ children }: PropsWithChildren) {
  return (
    <>
      <View className="bg-slate-100 flex-1">
        <View className="w-11/12 self-center my-5">{children}</View>
      </View>
    </>
  );
}
