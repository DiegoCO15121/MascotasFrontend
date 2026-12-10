import { ApolloClient } from "@apollo/client";
import { BreedRepositoryImpl } from "../graphql/repository/BreedsRepositoryImpl";
import { GetBreedsUseCase } from "@/application/breed/GetBreedsUseCase";

export const createBreedContainer = ({
  apolloClient,
}: {
  apolloClient: ApolloClient;
}) => {
  const breedRepository = new BreedRepositoryImpl(apolloClient);

  return {
    getBreedsUseCase: new GetBreedsUseCase(breedRepository),
  };
};
