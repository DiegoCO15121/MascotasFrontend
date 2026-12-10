import { View } from "react-native";
import React, { PropsWithChildren } from "react";

export default function AppLayoutShell({ children }: PropsWithChildren) {
  return (
    <>
      <View className="bg-slate-100 dark:bg-neutral-950 flex-1">
        <View className="w-11/12 self-center">{children}</View>
      </View>
    </>
  );
}
