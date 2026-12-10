import FontAwesome from "@expo/vector-icons/FontAwesome";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

type MapComponentProps = {
  latitude: number;
  longitude: number;
  readonly?: boolean;
  isLostMap?: boolean;
  onChangeLocation?: ({
    latitude,
    longitude,
  }: {
    latitude: number;
    longitude: number;
  }) => void;
};

export default function AppMapView({
  latitude,
  longitude,
  readonly = false,
  isLostMap = false,
  onChangeLocation,
}: MapComponentProps) {
  const [deltas, setDeltas] = useState({
    latitudeDelta: 0.003,
    longitudeDelta: 0.003,
  });

  return (
    <View className="flex-1 relative">
      <View className="flex-1 rounded-2xl overflow-hidden">
        <MapView
        loadingEnabled
        zoomEnabled
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: deltas.latitudeDelta,
          longitudeDelta: deltas.longitudeDelta,
        }}
        onRegionChangeComplete={(newRegion) => {
          setDeltas({
            latitudeDelta: newRegion.latitudeDelta,
            longitudeDelta: newRegion.longitudeDelta,
          });

          if (!readonly) {
            onChangeLocation?.({
              latitude: newRegion.latitude,
              longitude: newRegion.longitude,
            });
          }
        }}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
      >
        {readonly && (
          <Marker coordinate={{ latitude, longitude }}>
            <FontAwesome name="paw" size={35} color={isLostMap? '#c10007' : "#80c8ed"} />
          </Marker>
        )}
      </MapView>
      </View>

      {!readonly && (
        <View
          pointerEvents="none"
          className="absolute top-1/2 left-1/2 -mt-13 -ml-4"
        >
          <FontAwesome name="map-marker" size={50} color={isLostMap? '#c10007' : "#80c8ed"} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: "100%",
  },
});
