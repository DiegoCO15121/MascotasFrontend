export enum POST_TYPE {
 ADOPTION = 'adoption',
 LOST = 'lost'
}

export enum SEX_PET {

}

export interface posts {
    postType: POST_TYPE,
    petName: string,
    yearOfBirth: string
    sex: string
    breedId: string
    location: {
        latitude: number,
        longitude: number,
    }
    size: string, 
    description: string,
    color: string,
    isSterilized: string,
    isVaccinate: string
}