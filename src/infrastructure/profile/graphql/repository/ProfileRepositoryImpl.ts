import {
  PersonProfile,
  ProfileRepository,
  ShelterProfile,
} from "@/domain/user";
import {
  UpdateProfileDocument,
  UpdateProfileMutation,
  UpdateProfileMutationVariables,
  UserDocument,
  UserQuery,
  UserQueryVariables,
} from "@/infrastructure/graphql/generated/graphql";
import { ApolloClient } from "@apollo/client";
import { getPersonResponseMapper } from "../mappers/getPersonResponseMapper";
import { getShelterResponseMapper } from "../mappers/getShelterResponseMapper";
import {
  UpdatePersonProfileDto,
  UpdateShelterProfileDto,
} from "@/domain/user/dto";

export class ProfileRepositoryImpl implements ProfileRepository {
  constructor(private apolloClient: ApolloClient) {}

  async getPersonProfile(userId: string): Promise<PersonProfile> {
    const response = await this.apolloClient.query<
      UserQuery,
      UserQueryVariables
    >({
      query: UserDocument,
      fetchPolicy: "no-cache",
      variables: {
        userId,
      },
    });

    if (!response.data) throw new Error("Error de respuesta");

    const responseMapper = getPersonResponseMapper(response.data);

    return responseMapper;
  }

  async getShelterProfile(userId: string): Promise<ShelterProfile> {
    const response = await this.apolloClient.query<
      UserQuery,
      UserQueryVariables
    >({
      query: UserDocument,
      fetchPolicy: "no-cache",
      variables: {
        userId,
      },
    });

    if (!response.data) throw new Error("Error de respuesta");

    const responseMapper = getShelterResponseMapper(response.data);

    return responseMapper;
  }

  async updatePersonProfile(profile: UpdatePersonProfileDto): Promise<void> {
    await this.apolloClient.mutate<
      UpdateProfileMutation,
      UpdateProfileMutationVariables
    >({
      mutation: UpdateProfileDocument,
      variables: {
        updateProfileInput: {
          email: profile.email,
          phone: profile.phone,
          person: {
            firstName: profile.firstName,
            lastName: profile.lastName,
          },
          location: {
            latitude: profile.location.latitude,
            longitude: profile.location.longitude,
          },
        },
      },
    });
  }

  async updateShelterProfile(profile: UpdateShelterProfileDto): Promise<void> {
    await this.apolloClient.mutate<
      UpdateProfileMutation,
      UpdateProfileMutationVariables
    >({
      mutation: UpdateProfileDocument,
      variables: {
        updateProfileInput: {
          email: profile.email,
          phone: profile.phone,
          shelter: {
            name: profile.name,
            description: profile.description,
          },
          location: {
            latitude: profile.location.latitude,
            longitude: profile.location.longitude,
          },
        },
      },
    });
  }
}
