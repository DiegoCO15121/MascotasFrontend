import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useGetComments = ({
  petPostId,
  parentId,
  limit = 5,
  enabled = true,
}: {
  petPostId: string;
  parentId?: string;
  limit?: number;
  enabled?: boolean;
}) => {
  const { comment } = useAppContainer();

  return useInfiniteQuery({
    queryKey: ["comments", { petPostId, limit, parentId }],

    queryFn: async ({ pageParam }: { pageParam?: string }) => {
      return await comment.getCommentsUseCase.execute({
        petPostId,
        limit,
        cursor: pageParam,
        parentId,
      });
    },

    initialPageParam: undefined as string | undefined,

    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.cursor : undefined;
    },

    enabled,
    retry: 3,
  });
};
