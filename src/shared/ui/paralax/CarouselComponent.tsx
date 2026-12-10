import Carousel from "react-native-reanimated-carousel";
import { Dimensions, Image, View, Text } from "react-native";
import { useState } from "react";
import { Feather } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const HORIZONTAL_MARGIN = 16;
const CAROUSEL_WIDTH = width - HORIZONTAL_MARGIN * 2;

type CarouselComponentProps = {
  images: string[];
  bottomData?: string;
};

function CarouselSlide({ item, bottomData }: { item: string; bottomData?: string }) {
  const [hasError, setHasError] = useState(false);

  return (
    <View className="flex-1 rounded-xl overflow-hidden mx-1 bg-gray-100 dark:bg-neutral-800" style={{ elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 6 }}>
      {hasError ? (
        <View className="flex-1 justify-center items-center gap-2 bg-gray-100 dark:bg-neutral-800">
          <Feather name="image" size={40} color="#aaa" />
          <Text className="text-sm text-gray-400 font-medium">Imagen no disponible</Text>
        </View>
      ) : (
        <Image
          source={{ uri: item }}
          className="w-full h-full"
          resizeMode="cover"
          onError={() => setHasError(true)}
        />
      )}

      {bottomData && (
        <View className="absolute bottom-5 right-5 flex-row items-center gap-1">
          <Feather name="clock" size={12} color="rgba(255,255,255,0.9)" />
          <Text className="text-white/90 text-sm font-medium">{bottomData}</Text>
        </View>
      )}
    </View>
  );
}

export default function CarouselComponent({ images, bottomData }: CarouselComponentProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <View className="items-center">
      <Carousel
        width={CAROUSEL_WIDTH}
        height={300}
        data={images}
        loop={false}
        onSnapToItem={(index) => setActiveIndex(index)}
        renderItem={({ item }) => (
          <CarouselSlide item={item} bottomData={bottomData} />
        )}
      />

      {images.length > 1 && (
        <View className="flex-row justify-center items-center mt-2.5 gap-1.5">
          {images.map((_, index) => (
            <View
              key={index}
              className={`h-1.5 rounded-full ${index === activeIndex ? "w-4.5 bg-gray-800" : "w-1.5 bg-gray-300 dark:bg-neutral-700"}`}
            />
          ))}
        </View>
      )}
    </View>
  );
}