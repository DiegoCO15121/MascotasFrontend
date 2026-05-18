import { AdoptionRequestDataResponseType } from "@/domain/adoption/responses/adoptionRequestsResponses";

type ParsedUser = {
  type: "person" | "shelter";

  profileImageUrl?: string | null;

  displayName: string;

  firstName?: string | null;
  lastName?: string | null;

  shelterName?: string | null;
  shelterDescription?: string | null;
};

export function getAdoptionCardData(
  data: AdoptionRequestDataResponseType,
  fromRequester: boolean,
): ParsedUser {
  const user = fromRequester ? data.petPost.user : data.requesterUser;

  const isPerson = !!user.person;

  if (isPerson) {
    return {
      type: "person",

      profileImageUrl: user.profileImageUrl,

      displayName:
        `${user.person?.firstName ?? ""} ${user.person?.lastName ?? ""}`.trim(),

      firstName: user.person?.firstName,
      lastName: user.person?.lastName,
    };
  }

  return {
    type: "shelter",

    profileImageUrl: user.profileImageUrl,

    displayName: user.shelter?.name ?? "",

    shelterName: user.shelter?.name,
    shelterDescription: user.shelter?.description,
  };
}
