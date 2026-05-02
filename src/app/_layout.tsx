import "react-native-gesture-handler";
import { GluestackUIProvider } from "@/core/providers/gluestack-ui-provider";
import ReactQueryProvider from "@/core/providers/react-query-provider/ReactQueryProvider";
import RehydrateSessionProvider from "@/core/providers/rehydrate-session/RehydrateSessionProvider";
import "@/shared/ui/styles/global.css";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AppContainerProvider } from "@/core/providers/create-app-container/AppContainerProvider";
import { ApolloProviderWrapper } from "@/core/providers/apollo-provider-wrapper/ApolloProviderWrapper";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppContainerProvider>
        <ApolloProviderWrapper>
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
        </ApolloProviderWrapper>
      </AppContainerProvider>
    </GestureHandlerRootView>
  );
}
