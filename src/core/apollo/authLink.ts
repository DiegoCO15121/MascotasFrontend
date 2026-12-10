
import { SetContextLink } from "@apollo/client/link/context";
import { SecureStorage } from "../contracts/secureStorage";

export const createAuthLink = (secureStorage: SecureStorage) =>
  new SetContextLink(async (prevContext) => {
    const token = await secureStorage.getAccessToken();

    return {
      headers: {
        ...prevContext.headers,
        authorization: token ? `Bearer ${token}` : "",
      },
    };
  });
