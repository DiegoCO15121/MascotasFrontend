import { Stack } from "expo-router";
import GlobalAppLayout from "@/shared/ui/layouts/GlobalAppLayout";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackTitle: "",
        headerTitle: "Volver",
        headerTitleStyle: { color: "#80c8ed" },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: "#f1f5f9" },
      }}
      screenLayout={({ children }) => (
        <GlobalAppLayout>{children}</GlobalAppLayout>
      )}
    />
  );
}
