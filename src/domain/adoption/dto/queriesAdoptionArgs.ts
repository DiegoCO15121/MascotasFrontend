import { REQUEST_STATUS } from "../enums";

export type AdoptionRequestsArgs = {
  requestStatus?: REQUEST_STATUS;
  page?: string;
  limit?: number;
}