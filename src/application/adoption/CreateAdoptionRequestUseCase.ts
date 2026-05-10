import { CreateAdoptionRequestData } from "@/domain/adoption/dto/createAdoptionRequestData";
import { AdoptionRepository } from "@/domain/adoption/repositories/AdoptionRepository";

export class CreateAdoptionRequestUseCase {
  constructor(private adoptionRepository: AdoptionRepository) {}

  async execute({
      data,
      petPostId,
    }: {
      data: CreateAdoptionRequestData;
      petPostId: string;
    }): Promise<void> {
    if (!data) throw new Error("Invalid Data");

    await this.adoptionRepository.createAdoptionRequest({data, petPostId});
  }
}
