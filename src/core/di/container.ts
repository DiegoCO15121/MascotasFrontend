import { createAuthContainer, createHttpClient } from "@/infrastructure/auth";
import { SecureStorageImpl } from "@/infrastructure/storage/SecureStorageImpl";
import { createPostsContainer } from "@/infrastructure/posts/container/postContainer";
import { createApolloClient } from "../apollo";
import { createBreedContainer } from "@/infrastructure/breed/container/breedContainer";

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

  const breeds = createBreedContainer({
    apolloClient,
  });

  return {
    auth,
    posts,
    apolloClient,
    breeds,
  };
};
