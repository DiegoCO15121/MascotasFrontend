import { Location } from "@/domain/shared/value-objects/location";

export interface PersonProfile {
  id: string;
  email: string;
  phone: string;
  profileImageUrl: string;

  firstName: string;
  lastName: string;

  location: Location
}
