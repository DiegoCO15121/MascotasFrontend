import { UpdateAdoptionRequestData } from "@/domain/adoption/dto/updateAdoptionRequestData";
import { AdoptionRepository } from "@/domain/adoption/repositories/AdoptionRepository";

export class UpdateAdoptionRequestUseCase {
  constructor(private adotionRepository: AdoptionRepository) {}

  async execute(data: UpdateAdoptionRequestData) {
    if (!data) throw new Error("Invalid Data");

    await this.adotionRepository.updateAdoptionRequest(data);
  }
}
