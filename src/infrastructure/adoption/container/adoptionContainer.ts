import { ApolloClient } from "@apollo/client";
import { AdoptionRepositoryImpl } from "../graphql/repository/AdoptionRepositroyImpl";
import { CreateAdoptionRequestUseCase } from "@/application/adoption/CreateAdoptionRequestUseCase";
import { UpdateAdoptionRequestUseCase } from "@/application/adoption/UpdateAdoptionRequestUseCase";
import { GetMyAdoptionRequestUseCase } from "@/application/adoption/GetMyAdoptionRequestUseCase";
import { GetMyReceivedAdoptionRequestUseCase } from "@/application/adoption/GetMyReceivedAdoptionRequestUseCase";

export const createAdoptionContainer = ({
  apolloClient,
}: {
  apolloClient: ApolloClient;
}) => {
  const adoptionRepository = new AdoptionRepositoryImpl(apolloClient);

  return {
    createAdoptionRequestUseCase: new CreateAdoptionRequestUseCase(
      adoptionRepository,
    ),
    updateAdoptionRequestUseCase: new UpdateAdoptionRequestUseCase(
      adoptionRepository,
    ),
    getMyAdoptionRequestsUseCase: new GetMyAdoptionRequestUseCase(
      adoptionRepository,
    ),

    getMyReceivedAdoptionRequestUseCase:
      new GetMyReceivedAdoptionRequestUseCase(adoptionRepository),
  };
};
