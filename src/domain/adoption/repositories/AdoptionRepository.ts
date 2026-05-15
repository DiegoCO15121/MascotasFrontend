import { CreateAdoptionRequestData } from "../dto/createAdoptionRequestData";
import { AdoptionRequestsArgs } from "../dto/queriesAdoptionArgs";

import { UpdateAdoptionRequestData } from "../dto/updateAdoptionRequestData";
import { AdoptionRequestDetailResponseType } from "../responses/adoptionRequestDetailResponse";
import { AdoptionResquestsResponseType } from "../responses/adoptionRequestsResponses";

export interface AdoptionRepository {
  createAdoptionRequest({
    data,
    petPostId,
  }: {
    data: CreateAdoptionRequestData;
    petPostId: string;
  }): Promise<void>;

  getMyAdoptionRequest(
    args: AdoptionRequestsArgs,
  ): Promise<AdoptionResquestsResponseType>;

  getMyReceivedAdoptionRequest(
    args: AdoptionRequestsArgs,
  ): Promise<AdoptionResquestsResponseType>;

  updateAdoptionRequest(data: UpdateAdoptionRequestData): Promise<void>;

  getAdoptionRequestDetail(
    adoptionRequestId: string,
  ): Promise<AdoptionRequestDetailResponseType>;
}
