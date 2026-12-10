import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, View } from "react-native";
import { useThemeStore } from "@/store/theme.store";

export default function ThemeToggleButton() {
  const { mode, toggleMode } = useThemeStore();
  const isDark = mode === "dark";

  return (
    <View className="size-12 bg-gray-300 dark:bg-neutral-700 rounded-full overflow-hidden">
      <Pressable
        className="w-full h-full flex justify-center items-center"
        onPress={toggleMode}
        accessibilityRole="button"
        accessibilityLabel={isDark ? "Activar modo claro" : "Activar modo oscuro"}
      >
        <Ionicons name={isDark ? "sunny" : "moon"} size={22} color={isDark ? "#facc15" : "#62748e"} />
      </Pressable>
    </View>
  );
}
