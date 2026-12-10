import { UpdateMyProfileFormType } from "./profile.type";

export const UpdateMyProfileDefaultValues: UpdateMyProfileFormType = {
 email: '',
    phone: '',

    name: '',
    description: '',

    firstName: '',
    lastName: '',

    profileImageUrl: '',

    location: {
        latitude: 0,
        longitude: 0
    }
}