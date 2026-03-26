import { SetContextLink } from "@apollo/client/link/context";
import * as SecureStore from "expo-secure-store";

export const authLink = new SetContextLink(async (prevContext, operation) => {
  const token = await SecureStore.getItemAsync("token");

  return {
    headers: {
      ...prevContext.headers,
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});
