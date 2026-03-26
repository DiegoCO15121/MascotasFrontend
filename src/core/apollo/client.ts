import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client";
import { Platform } from "react-native";
import { authLink } from "./authLink";

const httpLink = new HttpLink({
  uri:
    Platform.OS === "android"
      ? process.env.FRONTEND_URL
      : process.env.BACKEND_URL,
});

export const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
