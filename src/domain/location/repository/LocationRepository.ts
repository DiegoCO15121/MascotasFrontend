import { Location } from "../entity/Location";

export interface LocationRepository {
  getAddressFromCoordinate(
    {lat, lng}:{lat: number, lng: number}
  ): Promise<Location>;
}
