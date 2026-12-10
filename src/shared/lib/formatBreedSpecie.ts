import { BREED_SPECIE } from "@/domain/breed/enum";

export const formatBreedSpecie = (specie?: BREED_SPECIE | null
) => {
    return specie === BREED_SPECIE.CAT? 'Gato' : 'Perro'
}