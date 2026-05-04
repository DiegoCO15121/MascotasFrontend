import { Location } from "@/domain/location/entity/Location";
import { LocationRepository } from "@/domain/location/repository/LocationRepository";

export class LocationRepositoryImpl implements LocationRepository {
  constructor(private apiKey: string) {}

  async getAddressFromCoordinate({
    lat,
    lng,
  }: {
    lat: number;
    lng: number;
  }): Promise<Location> {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${this.apiKey}&language=es`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("No se encontró dirección");
    }

    return {
      latitude: lat,
      longitude: lng,
      address: data.results[0].formatted_address,
    };
  }
}
