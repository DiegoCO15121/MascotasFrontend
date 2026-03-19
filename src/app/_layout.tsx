import { GluestackUIProvider } from "@/core/providers/gluestack-ui-provider";
import "@/shared/ui/styles/global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <GluestackUIProvider mode="system">
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="auth" />
        {/* <Stack.Screen name="app" /> */}
      </Stack>
    </GluestackUIProvider>
  );
}
