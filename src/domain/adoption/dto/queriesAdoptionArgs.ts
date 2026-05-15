import { REQUEST_STATUS } from "../enums";

export type AdoptionRequestsArgs = {
  limit?: number;
  cursor?: string;
  requestStatus?: REQUEST_STATUS;
};

