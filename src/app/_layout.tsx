import ApolloClientProvider from "@/core/providers/apollo-provider/ApolloClientProvider";
import { GluestackUIProvider } from "@/core/providers/gluestack-ui-provider";
import ReactQueryProvider from "@/core/providers/react-query-provider/ReactQueryProvider";
import GlobalAppLayout from "@/shared/ui/layouts/GlobalAppLayout";
import "@/shared/ui/styles/global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <ApolloClientProvider>
      <GluestackUIProvider mode="system">
        <ReactQueryProvider>
            <Stack
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="auth" />
            <Stack.Screen name="(protected)" />
          </Stack>
        </ReactQueryProvider>
      </GluestackUIProvider>
    </ApolloClientProvider>
  );
}
