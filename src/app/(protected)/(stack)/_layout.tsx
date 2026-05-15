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
    >
      <Stack.Screen
        name="notifications"
        options={{ headerTitle: "Notificaciones" }}
      />
      <Stack.Screen
        name="posts/steps"
       /*  options={{ headerTitle: "Volver al Inicio" }} */
      />
      <Stack.Screen
        name="posts/detail/[id]"
        /* options={{ headerTitle: "Volver al Inicio" }} */
      />
      <Stack.Screen
        name="adoption/request"
        /* options={{ headerTitle: "Volver a la Publicación" }} */
      />
      {/* <Stack.Screen
        name="adoption/detail/[postId]"
      /> */}
    </Stack>
  );
}
