import AuthGuard from "@/presentation/auth/guards/auth.guard";
import GlobalAppLayout from "@/shared/ui/layouts/GlobalAppLayout";
import { Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: false }}
      screenLayout={({ children }) => (
        <AuthGuard>
          <GlobalAppLayout>{children}</GlobalAppLayout>
        </AuthGuard>
      )}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="confirmEmail" />
    </Stack>
  );
}
