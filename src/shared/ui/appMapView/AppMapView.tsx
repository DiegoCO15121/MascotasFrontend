import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { MapPressEvent, PROVIDER_GOOGLE } from "react-native-maps";

type MapComponentProps = {
  latitude: number;
  longitude: number;
  readonly?: boolean;
  onChangeLocation?: ({ latitude, longitude }: { latitude: number; longitude: number }) => void;
};

export default function AppMapView({
  latitude,
  longitude,
  readonly = true,
  onChangeLocation,
}: MapComponentProps) {
  const [coords, setCoords] = useState({
    ltd: latitude,
    lng: longitude,
    ltdDelta: 0.003,
    lngDelta: 0.003,
  });

  return (
    <View className="flex-1 relative">
      <MapView
        loadingEnabled
        zoomEnabled={true}
        region={{
          latitude: coords.ltd,
          longitude: coords.lng,
          latitudeDelta: coords.ltdDelta,
          longitudeDelta: coords.lngDelta,
        }}
        onRegionChangeComplete={(newRegion) => {
          setCoords({
            ltd: newRegion.latitude,
            lng: newRegion.longitude,
            ltdDelta: newRegion.latitudeDelta,
            lngDelta: newRegion.longitudeDelta,
          });

          if (!onChangeLocation) return;
          onChangeLocation({
            latitude: newRegion.latitude,
            longitude: newRegion.longitude,
          });
        }}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
      ></MapView>

      <View
        pointerEvents="none"
        className="absolute top-1/2 left-1/2 -mt-13 -ml-4 "
      >
        <FontAwesome name="map-marker" size={50} color="#80c8ed" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: "100%",
  },
});
