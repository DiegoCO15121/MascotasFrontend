import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from "@apollo/client";
import { Platform } from "react-native";
import { createAuthLink } from "./authLink";
import { SecureStorage } from "../contracts/secureStorage";
import { createErrorLink } from "./errorLink";
import { AuthManager } from "../contracts/AuthManager";

export const createApolloClient = ({
  secureStorageRepository,
  authManager,
}: {
  secureStorageRepository: SecureStorage;
  authManager: AuthManager;
}) => {
  const httpLink = new HttpLink({
    uri:
      Platform.OS === "android"
        ? process.env.GRAPHQL_API_ANDROID
        : process.env.GRAPHQL_API,
  });

  const authLink = createAuthLink(secureStorageRepository);
  const errorLink = createErrorLink(authManager);

  return new ApolloClient({
    link: ApolloLink.from([authLink, httpLink, errorLink]),
    cache: new InMemoryCache(),
  });
};
