import { BREED_SPECIE } from "@/domain/breed/enum";

export const formatBreedSpecie = (specie: BREED_SPECIE) => {
    return specie === BREED_SPECIE.CAT? 'Gato' : 'Perro'
}