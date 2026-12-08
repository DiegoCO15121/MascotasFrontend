import { FontAwesome } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";

const COLOR = "#80c8ed";

export default function EmptyNotifications() {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -7,
          duration: 2200,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2200,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <Animated.View
      style={{ opacity: fadeAnim }}
      className="flex-1 items-center justify-center px-8"
    >
      <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
        <View
          className="w-28 h-28 rounded-full items-center justify-center mb-8"
          style={{
            backgroundColor: `${COLOR}20`,
            shadowColor: COLOR,
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.25,
            shadowRadius: 16,
            elevation: 6,
          }}
        >
          <FontAwesome name="bell" size={40} color="#80c8ed" />
        </View>
      </Animated.View>

      <Text className="text-gray-700 dark:text-neutral-100 text-xl font-semibold text-center mb-2">
        Sin notificaciones
      </Text>

      <Text
        className="text-gray-400 text-md text-center leading-5"
        style={{ maxWidth: 220 }}
      >
        Estás al día. Te avisaremos cuando haya algo nuevo.
      </Text>

      <View
        className="h-0.5 w-12 rounded-full mt-8"
        style={{ backgroundColor: COLOR, opacity: 0.5 }}
      />
    </Animated.View>
  );
}
