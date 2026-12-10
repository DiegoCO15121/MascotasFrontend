import { AdoptionRequestDataResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";
import { AdoptionRequestsQuery } from "@/infrastructure/graphql/generated/graphql";
import { mapAdoption } from "./mapAdoptions";

interface MyAdoptionsResponseMapped {
  hasNextPage: boolean;
  cursor?: string | null;
  data: AdoptionRequestDataResponseType[];
}

export const getMyAdoptionRequestMapper = (
  response: AdoptionRequestsQuery,
): MyAdoptionsResponseMapped => {
  const { adoptionRequests } = response;
  return {
    hasNextPage: adoptionRequests.hasNextPage,
    cursor: adoptionRequests.cursor,
    data: adoptionRequests.data.map((r) => mapAdoption(r)),
  };
};
