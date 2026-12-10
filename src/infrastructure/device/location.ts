import * as Location from "expo-location";

export type DeviceLocationResult =
  | { latitude: number; longitude: number }
  | { error: "PERMISSION_DENIED" | "LOCATION_UNAVAILABLE" };

export const getCurrentLocation = async (): Promise<DeviceLocationResult> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      return { error: "PERMISSION_DENIED" };
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch {
    return { error: "LOCATION_UNAVAILABLE" };
  }
};
