import { Stack } from "expo-router";
import GlobalAppLayout from "@/shared/ui/layouts/GlobalAppLayout";
import { useThemeStore } from "@/store/theme.store";

export default function RootLayout() {
  const isDark = useThemeStore((s) => s.mode === "dark");

  return (
    <Stack
      screenOptions={{
        headerBackTitle: "",
        headerTitleAlign: 'left',

        headerTitle: "Volver",
        headerBackButtonDisplayMode: 'minimal',

        headerTitleStyle: { color: "#80c8ed" },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: isDark ? "#0a0a0a" : "#f1f5f9" },
        headerTintColor: '#80c8ed'
      }}
      screenLayout={({ children }) => (
        <GlobalAppLayout>{children}</GlobalAppLayout>
      )}
    />
  );
}
