import NotificationCard from "../components/NotificationCard";
import { View, Text, FlatList } from "react-native";
import { useGetNotifications } from "../hooks/useGetNotifications";
import { Notification } from "@/infrastructure/graphql/generated/graphql";
import EmptyNotifications from "../components/EmptyNotification";

type SkeletonItem = { id: string; isSkeleton: true };
type NotificationItem = Notification & { isSkeleton: false };

const SKELETON_DATA: SkeletonItem[] = Array.from({ length: 4 }, (_, i) => ({
  id: `skeleton-${i}`,
  isSkeleton: true as const,
}));

export default function NotificationsScreen() {
  const { data, fetchNextPage, hasNextPage, isLoading } = useGetNotifications(
    {},
  );
  console.log("dataPages:", data?.pages);

  const allNotifications = data?.pages.flatMap((page) => page.data) ?? [];

  const notifications: (SkeletonItem | NotificationItem)[] = isLoading
    ? SKELETON_DATA
    : allNotifications.map((notification) => ({
        ...notification,
        isSkeleton: false as const,
      }));

  console.log("allNotifications: ", allNotifications);

  return (
    <>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30, gap: 20 }}
        ListHeaderComponent={
          <Text className="text-2xl font-bold text-slate-500">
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
      />
    </>
  );
}
