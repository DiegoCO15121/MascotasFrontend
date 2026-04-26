import { getCurrentLocation } from "@/infrastructure/device/location";
import { useEffect, useState } from "react";

export const useCurrentLocation = () => {
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    /*   let cancelled = false; */

    (async () => {
      const res = await getCurrentLocation();
      /*   if (cancelled) return; */

      if ("error" in res) {
        setError(res.error ?? null);
        setLocation({
          latitude: 17.074145120215753,
          longitude: -96.72309607023104,
        });
      } else {
        setLocation(res);
      }

      setLoading(false);
    })();

    /* return () => {
      cancelled = true;
    }; */
  }, []);

  return { location, error, loading };
};
