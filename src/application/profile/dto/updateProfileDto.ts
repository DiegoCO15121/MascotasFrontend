import { UpdatePersonProfileDto, UpdateShelterProfileDto } from "@/domain/user/dto";

export type UpdateProfileDto = UpdatePersonProfileDto & UpdateShelterProfileDto & {
    profileImageUrl: string
}