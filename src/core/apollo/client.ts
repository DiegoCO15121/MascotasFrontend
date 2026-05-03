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
import Constants from "expo-constants";

const { graphqlApiUrlAndroid, graphqlApiUrlIos } =
  Constants.expoConfig?.extra ?? {};

export const createApolloClient = ({
  secureStorageRepository,
  authManager,
}: {
  secureStorageRepository: SecureStorage;
  authManager: AuthManager;
}) => {
  const httpLink = new HttpLink({
    uri: Platform.OS === "android" ? graphqlApiUrlAndroid : graphqlApiUrlIos,
  });

  const authLink = createAuthLink(secureStorageRepository);
  const errorLink = createErrorLink(authManager);

  return new ApolloClient({
    link: ApolloLink.from([authLink, httpLink, errorLink]),
    cache: new InMemoryCache(),
  });
};
