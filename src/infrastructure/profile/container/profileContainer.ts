import { ApolloClient } from "@apollo/client";
import { AxiosInstance } from "axios";
import { ProfileRepositoryImpl } from "../graphql/repository/ProfileRepositoryImpl";
import { ProfileImageRepositoryImpl } from "../rest/repository/ProfileImageRepositoryImpl";
import { GetProfileUseCase } from "@/application/profile/GetProfileUseCase";
import { UpdateProfileUseCase } from "@/application/profile/UpdateProfileUseCase";

export const createProfileContainer = ({
  apolloClient,
  httpClient,
}: {
  apolloClient: ApolloClient;
  httpClient: AxiosInstance;
}) => {
  const profileRepository = new ProfileRepositoryImpl(apolloClient);
  const profileImageRepository = new ProfileImageRepositoryImpl(httpClient);

  return {
    getProfileUseCase: new GetProfileUseCase(profileRepository),
    updateProfileUseCase: new UpdateProfileUseCase(
      profileRepository,
      profileImageRepository,
    ),
  };
};
