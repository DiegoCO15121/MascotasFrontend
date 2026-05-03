import { Breed } from "../entities/Breed"



export type GetBreedsResponse = {
    data: Breed[]
    total: number
}