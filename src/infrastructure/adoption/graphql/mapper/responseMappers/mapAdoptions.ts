import { AdoptionRequestsQuery } from "@/infrastructure/graphql/generated/graphql";
import {
  AdoptionRequestDataResponseType,
  AdoptionResquestsResponseType,
} from "@/domain/adoption/responses/adoptionRequestsResponses";
import { REQUEST_STATUS } from "@/domain/adoption/enums";

type RawAdoptionRequest =
  AdoptionRequestsQuery["adoptionRequests"]["data"][number];

export const mapAdoption = (
  item: RawAdoptionRequest,
): AdoptionRequestDataResponseType => ({
  id: item.id,
  status: item.status as unknown as REQUEST_STATUS,
  createdAt: new Date(item.createdAt),
  petPost: {
    user: {
      profileImageUrl: item.petPost.user.profileImageUrl ?? "",
      person: item.petPost.user.person ?? null,
      shelter: item.petPost.user.shelter ?? null,
    },

    requesterUser: {
      profileImageUrl: item.requesterUser.profileImageUrl ?? "",
      person: item.requesterUser.person ?? undefined,
      shelter: item.requesterUser.shelter ?? undefined,
    },
  },
});
