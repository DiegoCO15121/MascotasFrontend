import { POST_TYPE } from "@/domain/post/enums";
import { useRouter } from "expo-router";
import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { PostWithUser } from "@/domain/post/responses/postResponse";
import { formatBreedSpecie } from "@/shared/lib/formatBreedSpecie";
import ActionButton from "../buttons/ActionButton";

type SummaryCardProps = {
  data: PostWithUser;
  isMyPost?: boolean;
  isLostPost?: boolean;
  handleAction?: (postId: string) => void;
};

export default function SummaryCard({
  data,
  isMyPost = false,
  handleAction,
}: SummaryCardProps) {
  const router = useRouter();
  const isAdoption = data.postType === POST_TYPE.ADOPTION;

  const route = isMyPost ? "/posts/edit/[postId]" : "/posts/detail/[postId]";

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: route,
          params: { postId: data.id },
        })
      }
      android_ripple={{ color: "rgba(0,0,0,0.06)" }}
      style={({ pressed }) => ({ opacity: pressed ? 0.96 : 1 })}
      className="bg-white dark:bg-neutral-900 rounded-2xl shadow-md"
    >
      <View className="rounded-2xl overflow-hidden border border-neutral-100 dark:border-neutral-800 shadow-sm">
        <View className="h-60 bg-slate-800 relative">
          {data.images ? (
            <Image
              source={{ uri: data.images[0] }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Ionicons name="paw" size={52} color="rgba(255,255,255,0.15)" />
            </View>
          )}

          <View
            className={`absolute top-2.5 left-2.5 flex-row items-center gap-1 px-2.5 py-1 
              rounded-full ${isAdoption ? "bg-primary-color" : "bg-red-400"}`}
          >
            <Ionicons
              name={isAdoption ? "heart" : "alert-circle"}
              size={11}
              color={isAdoption ? "#007595" : "#7f1d1d"}
            />
            <Text
              className={`text-xs font-semibold ${
                isAdoption ? "text-cyan-700" : "text-red-900"
              }`}
            >
              {isAdoption ? "Adopción" : "Perdido"}
            </Text>
          </View>

          <LinearGradient
            colors={[
              "transparent",
              `${isAdoption ? "rgba(128, 200, 237, 0.36)" : "rgba(254, 36, 36, 0.36)"}`,
            ]}
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              paddingHorizontal: 14,
              paddingBottom: 12,
              paddingTop: 32,
            }}
          />
          <View className="absolute bottom-0 left-0 right-0 px-3.5 pb-3 pt-8">
            <Text className="text-white text-lg font-semibold">
              {data.pet.petName}
            </Text>
            <Text className="text-white/60 text-md">
              {formatBreedSpecie(data.pet.breed.specie)}
            </Text>
          </View>
        </View>
      </View>

      <View className="px-3.5 pt-3 pb-3.5">
        <View className="flex-row gap-2 mb-3">
          <View className="flex-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl px-3 py-2">
            <Text className="text-[10px] text-slate-500 dark:text-neutral-400 uppercase tracking-wider mb-0.5">
              Raza
            </Text>
            <Text className="text-[13px] font-medium text-slate-700 dark:text-neutral-100 leading-tight">
              {data.pet.breed.name}
            </Text>
          </View>
          <View className="flex-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl px-3 py-2">
            <Text className="text-[10px] text-slate-500 dark:text-neutral-400 uppercase tracking-wider mb-0.5">
              Nacimiento
            </Text>
            <Text className="text-[13px] font-medium text-slate-700 dark:text-neutral-100">
              {data.pet.yearOfBirth}
            </Text>
          </View>
        </View>

        <View className="h-px bg-neutral-100 dark:bg-neutral-800 mb-3" />

        <View className="flex-row items-center">
          {/* <View className="flex-row items-center gap-2">
              <View className="w-7 h-7 rounded-full bg-blue-500 items-center justify-center">
                <Text className="text-white text-[11px] font-semibold">
                  {data.?.name?.charAt(0) ?? "?"}
                </Text>
              </View>
              <Text className="text-xs text-neutral-400">
                {data.author?.name ?? "Publicación"}
              </Text>
            </View> */}

          {isMyPost ? (
            <View className="flex-row justify-between items-center gap-x-3">
              <ActionButton
                action="edit"
                onPress={() =>
                  router.push({
                    pathname: "/posts/edit/[postId]",
                    params: { postId: data.id },
                  })
                }
              />
              <ActionButton
                action="delete"
                onPress={() => handleAction && handleAction(data.id)}
              />
            </View>
          ) : (
            <Pressable
              className={`px-4 py-1.5 rounded-full w-full ${
                isAdoption ? "bg-primary-color" : "bg-red-100"
              }`}
              onPress={() =>
                router.push({
                  pathname: route,
                  params: { postId: data.id },
                })
              }
            >
              <Text
                className={`text-lg font-semibold text-center ${
                  isAdoption ? "text-cyan-700" : "text-red-700"
                }`}
              >
                {isAdoption ? "Adóptame" : "Ver detalles"}
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </Pressable>
  );
}
