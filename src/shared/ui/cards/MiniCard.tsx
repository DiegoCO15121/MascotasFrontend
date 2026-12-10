import { View, Text, Image, Pressable } from "react-native";
import React from "react";
import { PostWithUser } from "@/domain/post/responses/postResponse";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { formatDaysAgo } from "@/shared/lib/formatDaysAgo";
import { formatDate } from "@/shared/lib/formatDate";
import { useGetAddress } from "@/shared/hooks/useGetAddress";
import { formatBreedSpecie } from "@/shared/lib/formatBreedSpecie";
import { useRouter } from "expo-router";

type MiniCardProps = {
  data: PostWithUser;
};

export default function MiniCard({ data }: MiniCardProps) {
  const { data: addressData } = useGetAddress({
    lat: data.location.latitude,
    lng: data.location.longitude,
  });

  const router = useRouter()

  return (
    <Pressable
      onPress={() => router.push({pathname: '/posts/detail/[postId]', params: {postId: data.id}})}
      android_ripple={{ color: "rgba(0,0,0,0.06)" }}
      style={({ pressed }) => ({ opacity: pressed ? 0.96 : 1 })}
      
    >
      <View className="w-70 rounded-2xl bg-white dark:bg-neutral-900 ">
        <View className="w-full h-40 relative">
          <Image
            source={{ uri: data.images[0] }}
            className="w-full h-full"
            resizeMode="cover"
          />

          <LinearGradient
            colors={["transparent", "rgba(254, 36, 36, 0.36)"]}
            className="absolute bottom-0 left-0 right-0 h-15"
          />

          <View className="absolute top-2.5 left-2.5 bg-red-500 rounded-md px-2 py-0.5">
            <Text className="text-white text-md font-bold tracking-wider">
              PERDIDO
            </Text>
          </View>

          <View className="absolute bottom-2 right-2.5 flex-row items-center gap-1">
            <Feather name="clock" size={12} color="rgba(255,255,255,0.9)" />
            <Text className="text-white/90 text-md font-medium">
              {formatDaysAgo(data.lostPost?.lastSeenDate ?? "")}
            </Text>
          </View>
        </View>

        <View className="px-2.5 pt-2.5 pb-3">
          <Text
            className="text-slate-900 dark:text-neutral-100 text-md font-bold mb-1.5"
            numberOfLines={1}
          >
            {data.pet.petName}
          </Text>

          <View className="flex-row items-center gap-1.5 mb-1">
            <Feather name="map-pin" size={12} color="#94a3b8" />
            <Text
              className="text-slate-500 dark:text-neutral-400 text-md flex-1 shrink"
              numberOfLines={2}
            >
              {addressData?.address ?? "Cargando..."}
            </Text>
          </View>

          <View className="flex-row items-center gap-1.5">
            <Feather name="calendar" size={12} color="#94a3b8" />
            <Text className="text-slate-500 dark:text-neutral-400 text-md">
              {formatDate(data.lostPost?.lastSeenDate ?? "")}
            </Text>
          </View>

          <View className="flex-row flex-wrap gap-1.5 mt-2 w-full justify-end">
            {data.pet.breed ? (
              <View className="bg-blue-50 rounded-full px-2 py-0.5">
                <Text className="text-primary-color text-xs font-semibold">
                  {data.pet.breed.name}
                </Text>
              </View>
            ) : null}
            {data.pet.breed ? (
              <View className="bg-slate-100 dark:bg-neutral-950 rounded-full px-2 py-0.5">
                <Text className="text-slate-600 dark:text-neutral-400 text-xs font-semibold">
                  {formatBreedSpecie(data.pet.breed.specie)}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </Pressable>
  );
}
