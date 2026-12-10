import NotificationCard from "../components/NotificationCard";
import { View, Text, FlatList } from "react-native";
import { useGetNotifications } from "../hooks/useGetNotifications";
import { Notification } from "@/infrastructure/graphql/generated/graphql";
import EmptyNotifications from "../components/EmptyNotification";
import SecondarySpinner from "@/shared/loading/ui/SecondarySpinner";

type SkeletonItem = { id: string; isSkeleton: true };
type NotificationItem = Notification & { isSkeleton: false };

const SKELETON_DATA: SkeletonItem[] = Array.from({ length: 4 }, (_, i) => ({
  id: `skeleton-${i}`,
  isSkeleton: true as const,
}));

export default function NotificationsScreen() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useGetNotifications({});


  const allNotifications = data?.pages.flatMap((page) => page.data) ?? [];

  const notifications: (SkeletonItem | NotificationItem)[] = isLoading
    ? SKELETON_DATA
    : allNotifications.map((notification) => ({
        ...notification,
        isSkeleton: false as const,
      }));


  return (
    <>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30, gap: 20 }}
        ListHeaderComponent={
          <Text className="text-2xl font-bold text-slate-500 dark:text-neutral-400">
            Actualizaciones para ti
          </Text>
        }
        renderItem={({ item }) =>
          item.isSkeleton ? (
            <></>
          ) : (
            <NotificationCard
              id={item.id}
              title={item.title}
              body={item.body}
            />
          )
        }
        ListEmptyComponent={
          <View className="mt-30">
            <EmptyNotifications />
          </View>
        }
        onEndReached={() => {
          if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.4}
        ListFooterComponent={
          isFetchingNextPage ? <SecondarySpinner size={0.2} /> : null
        }
      />
    </>
  );
}
