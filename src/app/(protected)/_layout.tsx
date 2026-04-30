import ProtectedGuard from "@/presentation/auth/guards/protected.guard";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <>
      <ProtectedGuard>
        <Stack screenOptions={{ headerShown: false }} />

      </ProtectedGuard>
    </>
  );
}
