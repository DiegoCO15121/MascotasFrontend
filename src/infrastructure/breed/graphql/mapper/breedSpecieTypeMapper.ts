import { BREED_SPECIE } from "@/domain/breed/enum";
import { Specie } from "@/infrastructure/graphql/generated/graphql";


export const mapsBreedSpecieType = (
  type?: BREED_SPECIE
): Specie => {
  const finalType = type ?? BREED_SPECIE.DOG;

  switch (finalType) {
    case BREED_SPECIE.DOG:
      return Specie.Dog;

    case BREED_SPECIE.CAT:
      return Specie.Cat;

    default:
      throw new Error("Invalid post type");
  }
};