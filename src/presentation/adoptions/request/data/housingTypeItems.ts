import { REQUEST_HOUSING_TYPE } from "@/domain/adoption/enums";

export const labelsHousingType: Record<string, string> = {
  APARTMENT: "Apartamento",
  FARM: "Granja",
  HOUSE: "Casa",
};


export const housingTypeItems = Object.entries(REQUEST_HOUSING_TYPE).map(([key, value]) => ({
    label: labelsHousingType[key],
    value,
  }));