import { Location } from "@/domain/shared/value-objects/location";

export interface ShelterProfile {
  id: string;
  email: string;
  phone: string;
  profileImageUrl: string;

  name: string;
  description: string;

  location: Location;
}
