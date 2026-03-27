import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { Platform } from "react-native";
import { authLink } from "./authLink";

const httpLink = new HttpLink({
  uri:
    Platform.OS === "android"
      ? process.env.GRAPHQL_API_ANDROID
      : process.env.GRAPHQL_API,
});

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
