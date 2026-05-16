import { AdoptionRequestDetailResponseType } from "@/domain/adoption/responses/adoptionRequestDetailResponse";

type ParsedUser = {
  type: "person" | "shelter";

  email: string;
  phone: string;
  profileImageUrl?: string | null;

  displayName: string;

  firstName?: string | null;
  lastName?: string | null;

  shelterName?: string | null;
  shelterDescription?: string | null;

  location: {
    latitude: number;
    longitude: number;
  };
};

export function getAdoptionUserData(
  data: AdoptionRequestDetailResponseType,
  fromRequester: boolean,
): ParsedUser {

  const user = fromRequester ? data.petPost.user : data.requesterUser;

  const isPerson = !!user.person;

  if (isPerson) {
    return {
      type: "person",

      email: user.email,
      phone: user.phone,
      profileImageUrl: user.profileImageUrl,

      displayName:
        `${user.person?.firstName ?? ""} ${user.person?.lastName ?? ""}`.trim(),

      firstName: user.person?.firstName,
      lastName: user.person?.lastName,

      location: {
        latitude: data.petPost.location.latitude,
        longitude: data.petPost.location.longitude,
      },
    };
  }

  return {
    type: "shelter",

    email: user.email,
    phone: user.phone,
    profileImageUrl: user.profileImageUrl,

    displayName: user.shelter?.name ?? "",

    shelterName: user.shelter?.name,
    shelterDescription: user.shelter?.description,

    location: {
      latitude: data.requesterUser.location.latitude,
      longitude: data.requesterUser.location.longitude,
    },
  };
}
