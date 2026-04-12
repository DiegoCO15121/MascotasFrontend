import ProtectedGuard from "@/presentation/auth/guards/protected.guard";
import GlobalAppLayout from "@/shared/ui/layouts/GlobalAppLayout";
import { Stack, useSegments } from "expo-router";

export default function RootLayout() {
  const segments = useSegments();
  const isTabs = segments[1] === "(tabs)";

  return (
    <Stack
      screenOptions={{
        headerBackTitle: "",
        headerTitle: "",
        headerShadowVisible: false,
        headerStyle: { backgroundColor: "#f1f5f9" },
      }}
      screenLayout={({ children }) => (
        <ProtectedGuard>
          {isTabs ? (
            <>{children}</>
          ) : (
            <GlobalAppLayout>{children}</GlobalAppLayout>
          )}
        </ProtectedGuard>
      )}
    >
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen name="myProfile" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="posts/index" />
    </Stack>
  );
}
