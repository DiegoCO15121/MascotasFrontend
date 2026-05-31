import {
  createAuthContainer,
  createHttpClient,
  setAuthManager,
} from "@/infrastructure/auth";
import { SecureStorageImpl } from "@/infrastructure/storage/SecureStorageImpl";
import { createPostsContainer } from "@/infrastructure/posts/container/postContainer";
import { createApolloClient } from "../apollo";
import { createBreedContainer } from "@/infrastructure/breed/container/breedContainer";
import { createLocationContainer } from "@/infrastructure/location/container/createLocationContainer";
import Constants from "expo-constants";
import { createAdoptionContainer } from "@/infrastructure/adoption/container/adoptionContainer";
import { createProfileContainer } from "@/infrastructure/profile/container/profileContainer";
import { createCommentContainer } from "@/infrastructure/comment/container/commentContainer";
import { createNotificationContainer } from "@/infrastructure/notification/container/NotificationContainer";

const { googleMapsApiKey } = Constants.expoConfig?.extra ?? {};

export const createAppContainer = () => {
  const secureStorageRepository = new SecureStorageImpl();
  const httpClient = createHttpClient(secureStorageRepository);

  const auth = createAuthContainer({
    httpClient,
    secureStorageRepository,
  });

  setAuthManager(auth.authManager);

  const apiKey = googleMapsApiKey;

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
    apiKey,
  });

  const adoption = createAdoptionContainer({
    apolloClient,
  });

  const profile = createProfileContainer({
    apolloClient,
    httpClient,
  });

  const comment = createCommentContainer({
    apolloClient,
  });

  const notification = createNotificationContainer({ apolloClient });

  return {
    auth,
    posts,
    apolloClient,
    breeds,
    address,
    adoption,
    profile,
    comment,
    notification,
  };
};
