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
    newProfileImg = false
  }: {
    personData: UpdateProfileDto;
    userType: USER_TYPES;
    newProfileImg?: boolean
  }) {
    const { profileImageUrl, ...person } = personData;

    if(newProfileImg) await this.profileImageRepository.uploadProfilePicture(profileImageUrl);

    if (userType === USER_TYPES.PERSON) {
      await this.profileRepository.updatePersonProfile(person);
    }

    if (userType === USER_TYPES.SHELTER) {
      await this.profileRepository.updateShelterProfile(person);
    }
  }
}
