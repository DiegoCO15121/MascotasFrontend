import { CreateAdoptionRequestData } from "@/domain/adoption/dto/createAdoptionRequestData";
import { AdoptionRepository } from "@/domain/adoption/repositories/AdoptionRepository";
import {
  AdoptionRequestDocument,
  AdoptionRequestQuery,
  AdoptionRequestQueryVariables,
  AdoptionRequestsDocument,
  AdoptionRequestsQuery,
  AdoptionRequestsQueryVariables, AdoptionRequestType,
  CreateAdoptionRequestDocument,
  CreateAdoptionRequestMutation,
  CreateAdoptionRequestMutationVariables,
  UpdateAdoptionRequestStatusDocument,
  UpdateAdoptionRequestStatusMutation,
  UpdateAdoptionRequestStatusMutationVariables
} from "@/infrastructure/graphql/generated/graphql";
import { ApolloClient } from "@apollo/client";
import { mapHousingType } from "../mapper/typeMappers/mapHousingType";
import { mapPetStayLocationType } from "../mapper/typeMappers/mapPetStayLocationType";
import { UpdateAdoptionRequestData } from "@/domain/adoption/dto/updateAdoptionRequestData";
import { mapRequestStatusType } from "../mapper/typeMappers/mapStatusAdoptionType";
import { AdoptionRequestsArgs } from "@/domain/adoption/dto/queriesAdoptionArgs";
import { AdoptionResquestsResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";
import { getMyAdoptionRequestMapper } from "../mapper/responseMappers/getMyAdoptionRequestMapper";
import { AdoptionRequestDetailResponseType } from "@/domain/adoption/responses/adoptionRequestDetailResponse";
import { getAdoptionRequestDetailMapper } from "../mapper/responseMappers/getAdoptionRequestDetailMapper";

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
          status: mapRequestStatusType(status)!,
        },
      },
    });

    if (!response) throw new Error("Error de Respuesta");
  }

  async getMyAdoptionRequest(
    args: AdoptionRequestsArgs,
  ): Promise<AdoptionResquestsResponseType> {
    const { limit, cursor, requestStatus } = args;

    const requestStatusMapped = mapRequestStatusType(requestStatus);

    const response = await this.client.query<
      AdoptionRequestsQuery,
      AdoptionRequestsQueryVariables
    >({
      query: AdoptionRequestsDocument,
      fetchPolicy: "no-cache",
      variables: {
        limit,
        cursor,
        requestStatus: requestStatusMapped,
        adoptionRequestType: AdoptionRequestType.Sent,
      },
    });

    if (!response.data) throw new Error("Erro de respuesta");

    const responseMapped = getMyAdoptionRequestMapper(response.data);

    return responseMapped;
  }

  async getMyReceivedAdoptionRequest(
    args: AdoptionRequestsArgs,
  ): Promise<AdoptionResquestsResponseType> {
    const { limit, cursor, requestStatus } = args;

    const requestStatusMapped = mapRequestStatusType(requestStatus);

    const response = await this.client.query<
      AdoptionRequestsQuery,
      AdoptionRequestsQueryVariables
    >({
      query: AdoptionRequestsDocument,
      fetchPolicy: "no-cache",
      variables: {
        limit,
        cursor,
        requestStatus: requestStatusMapped,
        adoptionRequestType: AdoptionRequestType.Received,
      },
    });

    if (!response.data) throw new Error("Erro de respuesta");

    const responseMapped = getMyAdoptionRequestMapper(response.data);

    return responseMapped;
  }

  async getAdoptionRequestDetail(
    adoptionRequestId: string,
  ): Promise<AdoptionRequestDetailResponseType> {
    const response = await this.client.query<
      AdoptionRequestQuery,
      AdoptionRequestQueryVariables
    >({ query: AdoptionRequestDocument, variables: { adoptionRequestId } });

    if (!response.data) throw new Error("Error de respuesta");

    const responseMappers = getAdoptionRequestDetailMapper(response.data);

    return responseMappers;
  }
}
