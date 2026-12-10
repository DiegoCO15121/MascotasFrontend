import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { ApolloProvider } from "@apollo/client/react";

export const ApolloProviderWrapper = ({ children }: any) => {
  const { apolloClient } = useAppContainer();

  return <ApolloProvider client={apolloClient}>{children}</ApolloProvider>;
};