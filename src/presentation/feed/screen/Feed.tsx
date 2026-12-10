import { SummaryCard, LoaderCard } from "@/shared/ui/cards";
import { View, Text, FlatList, RefreshControl } from "react-native";
import { useGetPosts } from "../hooks/useGetPosts";
import { MiniCard } from "@/shared/ui/cards";
import { PostWithUser } from "@/domain/post/responses/postResponse";
import { POST_TYPE } from "@/domain/post/enums";
import Filters from "../components/Filters";
import { useRef, useState } from "react";
import { useGetLostPost } from "../hooks/usGetLostPost";
import ScrollTopButton from "@/shared/ui/buttons/ScrollTopButton";
import { useScrollTop } from "@/shared/hooks/useScrollTop";
import EmptyPosts from "@/presentation/posts/shared/components/EmptyPosts";
import RecentlyLostEmpty from "../components/RecentlyLostEmpty";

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
  const {
    data,
    isLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isRefetching,
    handleRefresh,
  } = useGetPosts({
    limit: 3,
    postType: filter === "" ? undefined : filter,
  });
  const allPosts = data?.pages.flatMap((page) => page.data) ?? [];

  const { data: recentlyLost, isLoading: isLoadingRecentlyLost } =
    useGetLostPost({
      limit: 3,
      postType: POST_TYPE.LOST,
    });

  const posts: (SkeletonItem | FeedItem)[] = isLoading
    ? SKELETON_DATA
    : allPosts.map((item) => ({
        ...item,
        isSkeleton: false as const,
      }));

  const horizontalPosts: (SkeletonItem | FeedItem)[] = isLoadingRecentlyLost
    ? SKELETON_HORIZONTAL
    : (recentlyLost?.data ?? []).map((item) => ({
        ...item,
        isSkeleton: false as const,
      }));

  const { flatListRef, setShowScrollTop, showScrollTop, scrollToTop } =
    useScrollTop();

  return (
    <>
      <FlatList
        ref={flatListRef}
        onScroll={(event) => {
          const offsetY = event.nativeEvent.contentOffset.y;

          setShowScrollTop(offsetY > 500);
        }}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={handleRefresh}
            colors={["#80c8ed"]}
          />
        }
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30, gap: 20, paddingTop: 30 }}
        ListHeaderComponent={
          <View className="gap-y-6">
            <View className="gap-y-4">
              <Text className="bg-red-200 rounded-full py-1 px-3 text-red-800 font-bold max-w-3/12 text-center">
                Urgencia
              </Text>
              <Text className="text-xl font-semibold text-slate-700 dark:text-neutral-100">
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
                    <>
                      <MiniCard data={item} />
                    </>
                  )
                }
                contentContainerStyle={{ gap: 20 }}
                showsHorizontalScrollIndicator={false}
                ListEmptyComponent={
                  <View className="justify-center items-center w-full">
                    <RecentlyLostEmpty />
                  </View>
                }
                /*  onEndReached={() => {
                if(hasNextPage && !isFetchingNextPage) {
                  fetchNextPage();
                }
              }} */
              />
            </View>
            <View className="border border-slate-200 dark:border-neutral-800 w-full" />

            <Text className="text-slate-500 dark:text-neutral-400 font-bold text-xl">Filtros</Text>

            <Filters value={filter} onChange={setFilter} />
          </View>
        }
        renderItem={({ item }: { item: SkeletonItem | FeedItem }) =>
          item.isSkeleton ? (
            <View className="h-105 w-full">
              <LoaderCard />
            </View>
          ) : (
            <SummaryCard data={item} />
          )
        }
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isFetchingNextPage ? (
            <View className="h-105 w-full">
              <LoaderCard />
            </View>
          ) : null
        }
        ListEmptyComponent={<EmptyPosts isMyPosts={false} />}
      />
      {showScrollTop && <ScrollTopButton scrollToTop={scrollToTop} />}
    </>
  );
}
