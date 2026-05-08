import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { POST_TYPE } from "@/domain/post/enums";
import { useQuery } from "@tanstack/react-query";

export const useGetLostPost = ({
  limit = 4,
  postType = POST_TYPE.LOST,
  cursor,
}: {
  limit?: number;
  postType?: POST_TYPE;
  cursor?: string;
}) => {
  const { posts } = useAppContainer();

  return useQuery({
    queryKey: ["lostPost", { limit, postType, cursor }],
    queryFn: async () =>
      posts.getPostsUseCase.execute({ limit, cursor, postType }),
  });
};
