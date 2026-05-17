export interface ProfileImageRepository{
    uploadProfilePicture(image: string) : Promise<{url: string}>
}