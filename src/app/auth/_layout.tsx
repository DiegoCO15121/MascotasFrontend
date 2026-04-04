import AuthLayoutShell from "@/shared/ui/layouts/AuthLayoutShell";
import { Stack } from "expo-router";
import React from "react";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: false }}
      screenLayout={({ children }) => (
        <AuthLayoutShell>{children}</AuthLayoutShell>
      )}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="confirmEmail" />
    </Stack>
  );
}
