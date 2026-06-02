import { SummaryCard, LoaderCard } from "@/shared/ui/cards";
import { View, Text, FlatList, RefreshControl } from "react-native";
import { PostWithUser } from "@/domain/post/responses/postResponse";
import { POST_TYPE } from "@/domain/post/enums";
import { useState } from "react";
import { useGetPosts } from "@/presentation/feed/hooks/useGetPosts";
import * as SecureStore from "expo-secure-store";
import Filters from "@/presentation/feed/components/Filters";
import DeleteMyPostModal from "../components/DeleteMyPostModal";
import { useScrollTop } from "@/shared/hooks/useScrollTop";
import ScrollTopButton from "@/shared/ui/buttons/ScrollTopButton";

type SkeletonItem = { id: string; isSkeleton: true };
type FeedItem = PostWithUser & { isSkeleton: false };

const SKELETON_DATA: SkeletonItem[] = Array.from({ length: 4 }, (_, i) => ({
  id: `skeleton-${i}`,
  isSkeleton: true as const,
}));

export default function MyPostsScreen() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPost, setCurrentPost] = useState("");
  const userId = SecureStore.getItem("userId");
  const [filter, setFilter] = useState<POST_TYPE | "">("");

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage, handleRefresh,isRefetching } =
    useGetPosts({
      limit: 3,
      postType: filter === "" ? undefined : filter,
      userId,
    });
  const allPosts = data?.pages.flatMap((page) => page.data) ?? [];

  const posts: (SkeletonItem | FeedItem)[] = isLoading
    ? SKELETON_DATA
    : allPosts.map((item) => ({
        ...item,
        isSkeleton: false as const,
      }));

  const handleOnPressDelete = (postId: string) => {
    setIsOpen(true);
    setCurrentPost(postId);
  };

  const { scrollToTop, showScrollTop, setShowScrollTop, flatListRef } = useScrollTop();

  console.log(isLoading)
  return (
    <>
      <FlatList
        ref={flatListRef}
        onScroll={(event) => 
          setShowScrollTop(event.nativeEvent.contentOffset.y > 500)
        }
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={handleRefresh} colors={["#80c8ed"]} />
        }
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30, gap: 20, paddingTop: 30 }}
        ListHeaderComponent={
          <View className="gap-y-6">
            <Text className="text-slate-500 font-bold text-xl">Filtros</Text>

            <Filters value={filter} onChange={setFilter} />
          </View>
        }
        renderItem={({ item }) =>
          item.isSkeleton ? (
            <View className="h-105 w-full">
              <LoaderCard />
            </View>
          ) : (
            <SummaryCard
              data={item}
              isMyPost
              handleAction={handleOnPressDelete}
            />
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
            <View className="py-4">
              <LoaderCard />
            </View>
          ) : null
        }
      />

      <DeleteMyPostModal
        postId={currentPost}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
      {showScrollTop && (

          <ScrollTopButton scrollToTop={scrollToTop} />
        
      )}
    </>
  );
}
