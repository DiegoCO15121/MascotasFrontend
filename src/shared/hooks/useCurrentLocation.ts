import { getCurrentLocation } from "@/infrastructure/device/location";
import { useEffect, useState } from "react";

export const useCurrentLocation = () => {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  }>({ latitude: 17.074145120215753, longitude: -96.72309607023104 });

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const res = await getCurrentLocation();

      if ("error" in res) {
        setError(res.error ?? null);
        return;
      }
      setLocation(res);
    })();
  }, []);

  return { location, error };
};
