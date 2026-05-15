import { AdoptionRepository } from "@/domain/adoption/repositories/AdoptionRepository";

export class GetAdoptionRequestDetailUseCase {
  constructor(private adoptionRepository: AdoptionRepository) {}

  async execute(adoptionRequestId: string) {
    const response =
      await this.adoptionRepository.getAdoptionRequestDetail(adoptionRequestId);

    return response;
  }
}
