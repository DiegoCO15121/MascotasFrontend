import { createApolloClient } from "@/core/apollo/client";
import { createAuthContainer } from "@/infrastructure/auth/container/authContainer";
import { SecureStorageImpl } from "@/infrastructure/storage/SecureStorageImpl";

export const createAppApolloClient = () => {
  const secureStorage = new SecureStorageImpl();
  const { authManager } = createAuthContainer();

  return createApolloClient(secureStorage, authManager);
};
