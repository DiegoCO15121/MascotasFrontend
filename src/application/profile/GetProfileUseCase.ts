import { ProfileRepository } from "@/domain/user";
import { USER_TYPES } from "@/domain/user/enums/User";

export class GetProfileUseCase {
  constructor(private profileRepository: ProfileRepository) {}

  async execute({
    userId,
    userType,
  }: {
    userId: string;
    userType: USER_TYPES;
  }) {
    let response;

    if (userType === USER_TYPES.SHELTER) {
      response = await this.profileRepository.getShelterProfile(userId);
      return response;
    }

    response = await this.profileRepository.getPersonProfile(userId);

    return response;
  }
}
