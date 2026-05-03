import { BREED_SPECIE } from "@/domain/breed/enum";
import { BreedRepository } from "@/domain/breed/repository/BreedRepository";
import { GetBreedsResponse } from "@/domain/breed/responses/GetBreedsResponse";
import {
  BreedsDocument,
  BreedsQuery,
  BreedsQueryVariables
} from "@/infrastructure/graphql/generated/graphql";
import { ApolloClient } from "@apollo/client";
import { mapsBreedSpecieType } from "../mapper/breedSpecieTypeMapper";
import { removeTypename } from "@/shared/lib/mapGraphqlData";

export class BreedRepositoryImpl implements BreedRepository {
  constructor(private client: ApolloClient) {}
  async getBreeds(
    search?: string,
    limit?: number,
    specie?: BREED_SPECIE,
  ): Promise<GetBreedsResponse> {
    try {
      const specieMapped = mapsBreedSpecieType(specie);
      const response = await this.client.query<
        BreedsQuery,
        BreedsQueryVariables
      >({
        query: BreedsDocument,
        variables: {
          search,
          limit,
          specie: specieMapped,
        },

        fetchPolicy: 'no-cache'
      });

      const mappedData: GetBreedsResponse = removeTypename(response.data?.breeds);

      return mappedData;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}
