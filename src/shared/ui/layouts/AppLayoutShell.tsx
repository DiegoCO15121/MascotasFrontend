import { View, Text, ScrollView } from "react-native";
import React, { Children, PropsWithChildren } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MyProfileButton from "../buttons/MyProfileButton";
import NotificationButton from "../buttons/NotificationButton";
import SpinnerView from "@/shared/loading/ui/SpinnerView";

export default function AppLayoutShell({ children }: PropsWithChildren) {
  return (
    <>
      <View className="bg-white h-auto  rounded-lg w-full">
        <SpinnerView />
        <SafeAreaView>
          <View className="flex flex-row w-full justify-between items-center  px-5">
            <View className="flex-row items-center gap-x-4">
              <MyProfileButton onPress={() => {}} value={null} />
              <Text className="text-slate-800 font-semibold">Usuario</Text>
            </View>

            <View>
              <NotificationButton onPress={() => {}} />
            </View>
          </View>
        </SafeAreaView>
      </View>

      <View className="bg-slate-100 flex-1">
        <ScrollView>
          <View className="w-11/12 self-center my-5">{children}</View>
        </ScrollView>
      </View>
    </>
  );
}
