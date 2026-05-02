import { createAuthContainer, createHttpClient } from "@/infrastructure/auth";
import { SecureStorageImpl } from "@/infrastructure/storage/SecureStorageImpl";
import { createPostsContainer } from "@/infrastructure/posts/container/postContainer";
import { createApolloClient } from "../apollo";

export const createAppContainer = () => {
  const secureStorageRepository = new SecureStorageImpl();
  const httpClient = createHttpClient(secureStorageRepository);

  const auth = createAuthContainer({
    httpClient,
    secureStorageRepository,
  });

  const apolloClient = createApolloClient({
    secureStorageRepository,
    authManager: auth.authManager,
  });

  const posts = createPostsContainer({
    apolloClient,
    httpClient,
  });

  return {
    auth,
    posts,
    apolloClient,
  };
};
