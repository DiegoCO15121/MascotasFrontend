import { PersonProfile } from "@/domain/user";
import { UserQuery } from "@/infrastructure/graphql/generated/graphql";

export const getPersonResponseMapper = (data: UserQuery): PersonProfile => {
  const { person, shelter, location, ...userData } = data.user;

  const { __typename, ...newData } = userData;

  return {
    ...newData,

    firstName: person?.firstName ?? "",
    lastName: person?.lastName ?? "",
    profileImageUrl: newData.profileImageUrl ?? '',

    location: {
      latitude: location.latitude,
      longitude: location.longitude,
    },


  };
};
