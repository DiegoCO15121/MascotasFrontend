import React, { useEffect, useRef } from "react";
import { View, Animated, Easing } from "react-native";

export default function LoaderCard() {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, [animatedValue]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-185, 500],
  });

  return (
    <View className="bg-white dark:bg-neutral-900 items-center justify-center h-auto w-auto p-3 rounded-xl">
      <View className="relative overflow-hidden w-full">
        <View className="gap-y-3">
          <View className="bg-neutral-200 dark:bg-neutral-800 w-fulll rounded-lg h-5/6" />

          <View className="gap-y-3 h-1/6">
            <View className="bg-neutral-200 dark:bg-neutral-800 w-full h-3 rounded-xs" />

            <View className="bg-neutral-200 dark:bg-neutral-800 w-full h-4 rounded-xs" />
          </View>
        </View>

        <Animated.View
          className="absolute top-0 bottom-0 w-10 "
          style={{
            transform: [{ translateX }],
            backgroundColor: "rgba(255, 255, 255, 0.5)",
            shadowColor: "#FFF",
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.5,
            shadowRadius: 20,
          }}
        />
      </View>
    </View>
  );
}
