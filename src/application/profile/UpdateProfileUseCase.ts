import { ProfileRepository } from "@/domain/user";
import { USER_TYPES } from "@/domain/user/enums/User";
import { ProfileImageRepository } from "@/domain/user/repositories/ProfileImageRepository";
import { UpdateProfileDto } from "./dto/updateProfileDto";

export class UpdateProfileUseCase {
  constructor(
    private profileRepository: ProfileRepository,
    private profileImageRepository: ProfileImageRepository,
  ) {}

  async execute({
    personData,
    userType,
  }: {
    personData: UpdateProfileDto;
    userType: USER_TYPES;
  }) {
    const { profileImageUrl, ...person } = personData;

    await this.profileImageRepository.uploadProfilePicture(profileImageUrl);

    if (userType === USER_TYPES.PERSON) {
      await this.profileRepository.updatePersonProfile(person);
    }

    if (userType === USER_TYPES.SHELTER) {
      await this.profileRepository.updateShelterProfile(person);
    }
  }
}
