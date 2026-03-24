import * as Location from "expo-location";
import { AppleMaps, GoogleMaps } from "expo-maps";
import { useEffect, useState } from "react";
import { Platform, Text } from "react-native";

export default function Map() {
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null,
  );

  useEffect(() => {
    (async () => {
      // Pedir permisos
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        console.log("Permiso denegado");
        return;
      }

      // Obtener ubicación actual
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
    })();
  }, []);

  if (!location) {
    return <Text>Obteniendo ubicación...</Text>;
  }

  const { latitude, longitude } = location.coords;

  if (Platform.OS === "ios") {
    return (
      <AppleMaps.View
        style={{ flex: 1 }}
        cameraPosition={{
          coordinates: {
            latitude,
            longitude,
          },
          zoom: 15,
        }}
      />
    );
  }

  if (Platform.OS === "android") {
    return (
      <GoogleMaps.View
        style={{ flex: 1 }}
        cameraPosition={{
          coordinates: {
            latitude,
            longitude,
          },
          zoom: 15,
        }}
      />
    );
  }

  return <Text>Maps solo disponibles en iOS y Android</Text>;
}
