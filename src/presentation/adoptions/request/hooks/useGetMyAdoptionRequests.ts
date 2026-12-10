import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { REQUEST_STATUS } from "@/domain/adoption/enums";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

export const useGetMyAdoptionRequests = ({
  limit = 8,
  requestStatus,
  cursor,
}: {
  limit?: number;
  requestStatus?: REQUEST_STATUS;
  cursor?: string;
}) => {
  const { adoption } = useAppContainer();

  return useInfiniteQuery({
    queryKey: ["myAdoptionRequests", { limit, requestStatus, cursor }],

    queryFn: async ({ pageParam }: { pageParam?: string }) => {
      return await adoption.getMyAdoptionRequestsUseCase.execute({
        limit,
        requestStatus,
        cursor: pageParam,
      });
    },

    initialPageParam: undefined as string | undefined,

    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.cursor : undefined;
    },

    retry: 3,
  });
};
