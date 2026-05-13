import { CreateAdoptionRequestData } from "@/domain/adoption/dto/createAdoptionRequestData";
import { AdoptionRepository } from "@/domain/adoption/repositories/AdoptionRepository";
import {
  CreateAdoptionRequestDocument,
  CreateAdoptionRequestMutation,
  CreateAdoptionRequestMutationVariables,
  UpdateAdoptionRequestStatusDocument,
  UpdateAdoptionRequestStatusMutation,
  UpdateAdoptionRequestStatusMutationVariables,
} from "@/infrastructure/graphql/generated/graphql";
import { ApolloClient } from "@apollo/client";
import { mapHousingType } from "../mapper/mapHousingType";
import { mapPetStayLocationType } from "../mapper/mapPetStayLocationType";
import { UpdateAdoptionRequestData } from "@/domain/adoption/dto/updateAdoptionRequestData";
import { mapRequestStatusType } from "../mapper/mapStatusAdoptionType";

export class AdoptionRepositoryImpl implements AdoptionRepository {
  constructor(private client: ApolloClient) {}

  async createAdoptionRequest({
    data,
    petPostId,
  }: {
    data: CreateAdoptionRequestData;
    petPostId: string;
  }): Promise<void> {

  
    const { housingType, petStayLocation, ...adoptionData } = data;

    const response = await this.client.mutate<
      CreateAdoptionRequestMutation,
      CreateAdoptionRequestMutationVariables
    >({
      mutation: CreateAdoptionRequestDocument,
      variables: {
        createAdoptionRequestInput: {
          petPostId,
          ...adoptionData,
          housingType: mapHousingType(housingType),
          petStayLocation: mapPetStayLocationType(petStayLocation),
        },
      },
    });

    console.log(response)

    if (!response.data) throw new Error("Error de respuesta");

  }

  async updateAdoptionRequest(data: UpdateAdoptionRequestData): Promise<void> {
    const { requestId, status } = data;

    const response = await this.client.mutate<
      UpdateAdoptionRequestStatusMutation,
      UpdateAdoptionRequestStatusMutationVariables
    >({
      mutation: UpdateAdoptionRequestStatusDocument,
      variables: {
        updateAdoptionRequestStatusInput: {
          requestId,
          status: mapRequestStatusType(status),
        },
      },
    });

    if (!response) throw new Error("Error de Respuesta");
  }
}
