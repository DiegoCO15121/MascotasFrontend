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
      <Stack.Screen name="myProfile" options={{headerTitle: 'Mi Perfil'}} />
      <Stack.Screen name="notifications" options={{headerTitle: 'Notificaciones'}} />
      <Stack.Screen name="posts/steps" options={{headerTitle: 'Regresar al Inicio'}}/>
    </Stack>
  );
}
