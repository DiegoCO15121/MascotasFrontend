import { View, Text } from "react-native";
import React from "react";

export default function DetailBox({ text }: { text: string }) {
  return (
    <View
      className="mt-1.5 rounded-r-lg py-2 px-3"
      style={{
        backgroundColor: "#F1EFE8",
        borderLeftWidth: 2,
        borderLeftColor: "#B4B2A9",
      }}
    >
      <Text className="text-slate-600" style={{ fontSize: 12, lineHeight: 18 }}>
        {text}
      </Text>
    </View>
  );
}
