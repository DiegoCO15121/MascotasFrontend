export type UpdateMyProfileFormType = {
    email: string,
    phone: string,

    name?: string,
    description?: string,

    firstName?: string,
    lastName?: string,

    profileImageUrl: string

    location: {
        latitude: number,
        longitude: number
    }
}