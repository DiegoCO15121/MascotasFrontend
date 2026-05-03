import { BREED_SPECIE } from "@/domain/breed/enum";
import { BreedRepository } from "@/domain/breed/repository/BreedRepository";
import { GetBreedsResponse } from "@/domain/breed/responses/GetBreedsResponse";

export class GetBreedsUseCase {
  constructor(private breedRepository: BreedRepository) {}

  async execute(
    search?: string,
    limit?: number,
    specie?: BREED_SPECIE,
  ): Promise<GetBreedsResponse> {
    const breedsData = await this.breedRepository.getBreeds(
      search,
      limit,
      specie,
    );

    return breedsData;
  }
}
