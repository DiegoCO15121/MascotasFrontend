import { REQUEST_HOUSING_TYPE } from "@/domain/adoption/enums";
import {
    HousingType
} from "@/infrastructure/graphql/generated/graphql";

export const mapHousingType = (type: REQUEST_HOUSING_TYPE): HousingType => {
  switch (type) {
    case REQUEST_HOUSING_TYPE.APARTMENT:
      return HousingType.Apartment;

    case REQUEST_HOUSING_TYPE.FARM:
      return HousingType.Farm;

    case REQUEST_HOUSING_TYPE.HOUSE:
      return HousingType.House;

    default:
      throw new Error("invalid type");
  }
};
