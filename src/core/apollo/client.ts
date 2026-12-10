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
import { AuthManager } from "../contracts/authManager";
import Constants from "expo-constants";

const { graphqlApiUrlAndroid, graphqlApiUrlIos } =
  Constants.expoConfig?.extra ?? {};

  const fetchWithTimeout = (
  uri: RequestInfo | URL,
  options?: RequestInit
): Promise<Response> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  return fetch(uri, {
    ...options,
    signal: controller.signal,
  }).finally(() => clearTimeout(timeout));
};

export const createApolloClient = ({
  secureStorageRepository,
  authManager,
}: {
  secureStorageRepository: SecureStorage;
  authManager: AuthManager;
}) => {
  const httpLink = new HttpLink({
    uri: Platform.OS === "android" ? graphqlApiUrlAndroid : graphqlApiUrlIos,
    fetch: fetchWithTimeout,
  });

  const authLink = createAuthLink(secureStorageRepository);
  const errorLink = createErrorLink(authManager);

  return new ApolloClient({
    link: ApolloLink.from([errorLink, authLink, httpLink]),
    cache: new InMemoryCache(),
  });
};
