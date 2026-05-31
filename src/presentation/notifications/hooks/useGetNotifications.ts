import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { getNotificationsArgs } from "@/domain/notifications/dto/getNotificationsArgs";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useGetNotifications = ({
  limit = 7,
}: getNotificationsArgs) => {
  const { notification } = useAppContainer();

  return useInfiniteQuery({
    queryKey: ["notifications", { limit }],

    queryFn: async ({ pageParam }) =>
      notification.getNotificationsUseCase.execute({
        limit,
        cursor: pageParam,
      }),

    initialPageParam: undefined as string | undefined,

    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.cursor : undefined;
    },

    retry: 3,
  });
};
