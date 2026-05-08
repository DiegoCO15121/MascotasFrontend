import { InputSearch } from "@/shared/ui/inputs";
import { SummaryCard, LoaderCard } from "@/shared/ui/cards";
import { View, Text, FlatList } from "react-native";
import { useGetPosts } from "../hooks/useGetPosts";
import { MiniCard } from "@/shared/ui/cards";
import { PostWithUser } from "@/domain/post/responses/postResponse";
import { POST_TYPE } from "@/domain/post/enums";
import { useGetLostPost } from "../hooks/usGetLostPost";
import Filters from "../components/Filters";
import { useState } from "react";
import { BREED_SPECIE } from "@/domain/breed/enum";

type SkeletonItem = { id: string; isSkeleton: true };
type FeedItem = PostWithUser & { isSkeleton: false };

const SKELETON_DATA: SkeletonItem[] = Array.from({ length: 4 }, (_, i) => ({
  id: `skeleton-${i}`,
  isSkeleton: true as const,
}));

const SKELETON_HORIZONTAL: SkeletonItem[] = Array.from(
  { length: 3 },
  (_, i) => ({ id: `skeleton-h-${i}`, isSkeleton: true as const }),
);

export default function Feed() {
  const [filter, setFilter] = useState<POST_TYPE | "">("");
  const { data, isLoading } = useGetPosts({
    limit: 3,
    postType: filter === "" ? undefined : filter,
  });
  const { data: recentlyLost, isLoading: isLoadingRecentlyLost } = useGetPosts({
    limit: 3,
    postType: POST_TYPE.LOST,
  });

  const posts: (SkeletonItem | FeedItem)[] = isLoading
    ? SKELETON_DATA
    : (data?.data ?? []).map((item) => ({
        ...item,
        isSkeleton: false as const,
      }));

  const horizontalPosts: (SkeletonItem | FeedItem)[] = isLoadingRecentlyLost
    ? SKELETON_HORIZONTAL
    : (recentlyLost?.data ?? []).map((item) => ({
        ...item,
        isSkeleton: false as const,
      }));

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingBottom: 40, gap: 20 }}
      ListHeaderComponent={
        <View className="gap-y-6">
          <View className="gap-y-4">
            <Text className="bg-red-200 rounded-full py-1 px-3 text-red-800 font-bold max-w-3/12 text-center">
              Urgencia
            </Text>
            <Text className="text-xl font-semibold text-slate-700">
              Recientemente Pérdidos
            </Text>
            <FlatList
              horizontal
              data={horizontalPosts}
              keyExtractor={(item) => item.id + "_horizontal"}
              renderItem={({ item }) =>
                item.isSkeleton ? (
                  <View className="size-70">
                    <LoaderCard />
                  </View>
                ) : (
                  <MiniCard data={item} />
                )
              }
              contentContainerStyle={{ gap: 20 }}
              showsHorizontalScrollIndicator={false}
            />
          </View>
          <View className="border border-slate-200 w-full" />

          {/* Aqui van los filtros */}
          <Filters value={filter} onChange={setFilter} />
        </View>
      }
      renderItem={({ item }) =>
        item.isSkeleton ? (
          <View className="h-105 w-full">
            <LoaderCard />
          </View>
        ) : (
          <SummaryCard data={item} />
        )
      }
    />
  );
}
