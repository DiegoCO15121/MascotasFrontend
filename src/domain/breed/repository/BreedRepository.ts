
import { BREED_SPECIE } from "../enum";
import { GetBreedsResponse } from "../responses/GetBreedsResponse";

export interface BreedRepository {
  getBreeds(
    search?: string,
    limit?: number,
    specie?: BREED_SPECIE,
  ): Promise<GetBreedsResponse>;
}
