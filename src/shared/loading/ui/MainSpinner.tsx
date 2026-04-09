import React, { useEffect, useRef } from "react";
import { View, Animated, Easing } from "react-native";

export default function MainSpinner({
  size = 1,
  ballColor = "#62748e",
  shadowColor = "#51a2ff",
}) {
  const animation = useRef(new Animated.Value(0)).current;

  const dims = {
    containerW: 82 * size,
    containerH: 18 * size,
    ballSize: 16 * size,
    shadowSize: 16 * size,
    jumpRange: [-10 * size,  20 * size],
    shadowRangeL: [8 * size, 32 * size],
    shadowRangeR: [-8 * size, -32 * size],
  };

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animation, {
          toValue: 1,
          duration: 500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(animation, {
          toValue: 0,
          duration: 500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [animation]);

  const jump = animation.interpolate({
    inputRange: [0, 1],
    outputRange: dims.jumpRange,
  });

  const shadowL = animation.interpolate({
    inputRange: [0, 1],
    outputRange: dims.shadowRangeL,
  });

  const shadowR = animation.interpolate({
    inputRange: [0, 1],
    outputRange: dims.shadowRangeR,
  });

  return (
    <View
      style={{ width: dims.containerW, height: dims.containerH }}
      className="relative items-center justify-center"
    >
      <Animated.View
        className="absolute rounded-full"
        style={{
          width: dims.ballSize,
          height: dims.ballSize,
          backgroundColor: ballColor,
          transform: [{ translateY: jump }],
        }}
      />

      <View
        style={{ top: dims.containerH }}
        className="absolute flex-row justify-center w-full"
      >
        <Animated.View
          className="absolute rounded-full"
          style={{
            width: dims.shadowSize,
            height: dims.shadowSize,
            backgroundColor: shadowColor,
            transform: [{ translateX: shadowL }],
          }}
        />
        <Animated.View
          className="absolute rounded-full"
          style={{
            width: dims.shadowSize,
            height: dims.shadowSize,
            backgroundColor: shadowColor,
            transform: [{ translateX: shadowR }],
          }}
        />
      </View>
    </View>
  );
}
