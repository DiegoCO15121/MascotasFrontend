import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useInfiniteQuery } from "@tanstack/react-query";
import { POST_TYPE } from "@/domain/post/enums";

export const useGetPosts = ({
  postType,
  limit = 5,
  userId
}: {
  postType?: POST_TYPE;
  limit?: number;
  userId?: string | null
}) => {
  const { posts } = useAppContainer();

  return useInfiniteQuery({
    queryKey: ["posts", { postType, limit, userId }],

    queryFn: async ({ pageParam }: { pageParam?: string }) => {
      return await posts.getPostsUseCase.execute({
        postType,
        limit,
        cursor: pageParam,
        userId
      });
    },

    initialPageParam: undefined as string | undefined,

    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage
        ? lastPage.cursor
        : undefined;
    },

    retry: 3,
  });
};