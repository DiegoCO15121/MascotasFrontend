import React, { useEffect, useRef } from "react";
import { View, Animated, Easing, ViewStyle } from "react-native";

interface SpinnerProps {
  size?: number;
  color?: string;
  duration?: number;
}

export default function SecondarySpinner({
  size = 1,
  color = "#80c8ed",
  duration = 1000,
}: SpinnerProps) {
  // Inicializamos 3 valores animados en una sola referencia
  const anims = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  const baseSize = 32 * size;
  const spacing = -620 *size;

  useEffect(() => {
    // Configuraciones de duración: [Izquierda, Centro, Derecha]
    const timings = [0.9, 1, 1.1];

    const animations = anims.map((anim, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: duration * timings[i],
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: false,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: duration * timings[i],
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: false,
          }),
        ]),
      ),
    );

    Animated.parallel(animations).start();
  }, [duration]);

  // Configuración de los 3 círculos para iterar sobre ellos
  const circles = [
    { key: "left", anim: anims[0] },
    { key: "center", anim: anims[1] },
    { key: "right", anim: anims[2] },
  ];

  return (
    <View className="flex-row gap-x-3 items-center justify-center p-4 w-full h-full">
      {circles.map(({ key, anim }) => (
        <Animated.View
          key={key}
          className=" rounded-full"
          style={[
            {
              width: baseSize,
              height: baseSize,
              borderColor: color,
            } as ViewStyle,
            {
              borderWidth: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [2 * size, 10 * size],
              }),
            },
          ]}
        />
      ))}
    </View>
  );
}
