import ProtectedGuard from "@/presentation/auth/guards/protected.guard";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <>
    {/*   <ProtectedGuard>
      </ProtectedGuard> */}
        <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
