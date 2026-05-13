import { REQUEST_STATUS } from "@/domain/adoption/enums";
import { AdoptionRequestStatus } from "@/infrastructure/graphql/generated/graphql";

export const mapRequestStatusType = (
  type: REQUEST_STATUS | undefined,
): AdoptionRequestStatus | undefined => {
  switch (type) {
    case REQUEST_STATUS.APPROVED:
      return AdoptionRequestStatus.Approved;

    case REQUEST_STATUS.CANCELLED:
      return AdoptionRequestStatus.Cancelled;

    case REQUEST_STATUS.PENDING:
      return AdoptionRequestStatus.Pending;

    case REQUEST_STATUS.REJECTED:
      return AdoptionRequestStatus.Rejected;

    default:
      return undefined
  }
};
