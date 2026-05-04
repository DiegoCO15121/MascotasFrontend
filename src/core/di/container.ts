import { createAuthContainer, createHttpClient } from "@/infrastructure/auth";
import { SecureStorageImpl } from "@/infrastructure/storage/SecureStorageImpl";
import { createPostsContainer } from "@/infrastructure/posts/container/postContainer";
import { createApolloClient } from "../apollo";
import { createBreedContainer } from "@/infrastructure/breed/container/breedContainer";
import { createLocationContainer } from "@/domain/location/container/createLocationContainer";
import Constants from "expo-constants";

const { googleMapsApiKey } = Constants.expoConfig?.extra ?? {};

export const createAppContainer = () => {
  const secureStorageRepository = new SecureStorageImpl();
  const httpClient = createHttpClient(secureStorageRepository);
  const apiKey = googleMapsApiKey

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

  const address = createLocationContainer({
    apiKey
  })

  return {
    auth,
    posts,
    apolloClient,
    breeds,
    address
  };
};
