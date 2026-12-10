import { LocationRepository } from "@/domain/location/repository/LocationRepository";

export class GetAddressUseCase {
  constructor(private locationRepository: LocationRepository) {}

  async execute({ lat, lng }: { lat: number; lng: number }) {
    const address = await this.locationRepository.getAddressFromCoordinate({
      lat,
      lng,
    });

    return address
  }
}
