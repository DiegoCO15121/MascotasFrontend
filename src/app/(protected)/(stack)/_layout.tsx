import { Stack } from "expo-router";
import GlobalAppLayout from "@/shared/ui/layouts/GlobalAppLayout";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackTitle: "",
        headerTitleAlign: 'left',

        headerTitle: "Volver",
        headerBackButtonDisplayMode: 'minimal',

        headerTitleStyle: { color: "#80c8ed" },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: "#f1f5f9" },
        headerTintColor: '#80c8ed'
      }}
      screenLayout={({ children }) => (
        <GlobalAppLayout>{children}</GlobalAppLayout>
      )}
    />
  );
}
