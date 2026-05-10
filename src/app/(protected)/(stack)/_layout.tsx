import { Stack } from "expo-router";
import GlobalAppLayout from "@/shared/ui/layouts/GlobalAppLayout";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        /* headerBackTitle: "",
        headerTitle: "Regresar al inicio", */
        headerTitleStyle: { color: "#80c8ed" },
        headerShadowVisible: false,
        headerStyle: { backgroundColor: "#f1f5f9" },
      }}
      screenLayout={({ children }) => (
        <GlobalAppLayout>{children}</GlobalAppLayout>
      )}
    >
      <Stack.Screen name="notifications" options={{headerTitle: 'Notificaciones'}} />
      <Stack.Screen name="posts/steps" options={{headerTitle: 'Volver al Inicio'}}/>
      <Stack.Screen name="posts/detail/[id]" options={{headerTitle: 'Volver al inicio'}} />
      <Stack.Screen name="adoption" options={{headerTitle: 'Volver al inicio'}} />
    </Stack>
  );
}