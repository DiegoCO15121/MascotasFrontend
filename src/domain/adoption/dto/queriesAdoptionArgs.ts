import { Adoption } from "../entity/Adoption";
import { ADOPTION_REQUEST_TYPE, REQUEST_STATUS } from "../enums";

export type AdoptionRequestsArgs = {
  limit?: number;
  cursor?: string;
  requestStatus?: REQUEST_STATUS;
};

