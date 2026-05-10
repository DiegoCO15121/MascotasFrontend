import { AdoptionRequestsArgs } from "@/domain/adoption/dto/queriesAdoptionArgs";
import { AdoptionRepository } from "@/domain/adoption/repositories/AdoptionRepository";

export class GetMyReceivedAdoptionRequestUseCase {
  constructor(private adoptionRepositoy: AdoptionRepository) {}

  async execute(args: AdoptionRequestsArgs) {
    const response =
      await this.adoptionRepositoy.getMyReceivedAdoptionRequest(args);

    return response;
  }
}
