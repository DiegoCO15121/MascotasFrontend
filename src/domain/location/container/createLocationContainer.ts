import { GetAddressUseCase } from "@/application/location/GetAddressUseCase";
import { LocationRepositoryImpl } from "@/infrastructure/location/repository/LocationRepositoryImpl";

export const createLocationContainer = ({ apiKey }: { apiKey: string }) => {
  const locationRepository = new LocationRepositoryImpl(apiKey);

  return {
    getAddressUseCase: new GetAddressUseCase(locationRepository),
  };
};
