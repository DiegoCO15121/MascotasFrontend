import { REQUEST_STATUS } from "../enums";

export type UpdateAdoptionRequestData = {
  requestId: string;
  status: REQUEST_STATUS;
};
