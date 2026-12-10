import { ShelterProfile } from "@/domain/user";
import { UserQuery } from "@/infrastructure/graphql/generated/graphql";

export const getShelterResponseMapper = (data: UserQuery): ShelterProfile => {
  const { person, shelter, location, ...userData } = data.user;

  const { __typename, ...newData } = userData;

  return {
    ...newData,

    name: shelter?.name ?? "",
    description: shelter?.description ?? "",
    profileImageUrl: newData.profileImageUrl ?? "",

    location: {
      latitude: location.latitude,
      longitude: location.longitude,
    },
  };
};
