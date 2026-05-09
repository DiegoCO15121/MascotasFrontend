import Carousel from "react-native-reanimated-carousel";
import { Dimensions, Image, View, StyleSheet, Text } from "react-native";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const HORIZONTAL_MARGIN = 16;
const CAROUSEL_WIDTH = width - HORIZONTAL_MARGIN * 2;

type CarouselComponentProps = {
  images: string[];
  bottomData?: string;
};

export default function CarouselComponent({
  images,
  bottomData,
}: CarouselComponentProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View style={styles.container}>
      <Carousel
        width={CAROUSEL_WIDTH}
        height={300}
        data={images}
        loop={false}
        onSnapToItem={(index) => setActiveIndex(index)}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image
              source={{ uri: item }}
              style={styles.image}
              resizeMode="cover"
            />

            {bottomData && (
              <View className="absolute bottom-5 right-5 flex-row items-center gap-1">
                <Feather name="clock" size={12} color="rgba(255,255,255,0.9)" />
                <Text className="text-white/90 text-md font-medium">
                  {bottomData}
                </Text>
              </View>
            )}
          </View>
        )}
      />

      {images.length > 1 && (
        <View style={styles.dotsContainer}>
          {images.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === activeIndex && styles.dotActive]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  slide: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
    marginHorizontal: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
    backgroundColor: "#f0f0f0",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#ccc",
  },
  dotActive: {
    width: 18,
    backgroundColor: "#333",
  },
});
