import { AdoptionRequestsArgs } from "@/domain/adoption/dto/queriesAdoptionArgs";
import { AdoptionRepository } from "@/domain/adoption/repositories/AdoptionRepository";

export class GetMyAdoptionRequestUseCase {
    constructor(private adoptionRepositoy: AdoptionRepository) {}

    async execute(args: AdoptionRequestsArgs){
        const response = await this.adoptionRepositoy.getMyAdoptionRequest(args)

        return response
    }
}