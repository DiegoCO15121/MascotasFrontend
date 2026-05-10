import { CreateAdoptionRequestData } from "../dto/createAdoptionRequestData";
import { AdoptionRequestsArgs } from "../dto/queriesAdoptionArgs";
import { UpdateAdoptionRequestData } from "../dto/updateAdoptionRequestData";
import { AdoptionResponseType } from "../responses/adoptionResponses";

export interface AdoptionRepository {
  createAdoptionRequest({
    data,
    petPostId,
  }: {
    data: CreateAdoptionRequestData;
    petPostId: string;
  }): Promise<void>;

  /*   getMyAdoptionRequest(
    args: AdoptionRequestsArgs,
  ): Promise<AdoptionResponseType>;

  getMyReceivedAdoptionRequest(
    args: AdoptionRequestsArgs,
  ): Promise<AdoptionResponseType>; */

  updateAdoptionRequest(data: UpdateAdoptionRequestData): Promise<void>;
}
