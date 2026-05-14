import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { REQUEST_STATUS } from "@/domain/adoption/enums";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useGetMyReceivedAdoptionRequest = ({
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
    queryKey: ["myReceivedAdoptionRequest", { limit, requestStatus, cursor }],

    queryFn: async ({ pageParam }: { pageParam?: string }) => {
      return await adoption.getMyReceivedAdoptionRequestUseCase.execute({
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
