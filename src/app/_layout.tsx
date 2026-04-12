import ApolloClientProvider from "@/core/providers/apollo-provider/ApolloClientProvider";
import { GluestackUIProvider } from "@/core/providers/gluestack-ui-provider";
import ReactQueryProvider from "@/core/providers/react-query-provider/ReactQueryProvider";
import RehydrateSessionProvider from "@/core/providers/rehydrate-session/RehydrateSessionProvider";
import "@/shared/ui/styles/global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ApolloClientProvider>
      <GluestackUIProvider mode="system">
        <ReactQueryProvider>
          <RehydrateSessionProvider>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="auth" />
              <Stack.Screen name="(protected)" />
            </Stack>
          </RehydrateSessionProvider>
        </ReactQueryProvider>
      </GluestackUIProvider>
    </ApolloClientProvider>
  );
}
