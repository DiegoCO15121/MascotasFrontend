import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useQuery } from "@tanstack/react-query";
import { POST_TYPE } from "@/domain/post/enums";

export const useGetPosts = ({
  postType = POST_TYPE.ADOPTION,
  cursor,
  limit = 5,
}: {
  postType?: POST_TYPE | null;
  cursor?: string;
  limit?: number;
}) => {
  const { posts } = useAppContainer();

  return useQuery({
    queryKey: ["posts", { postType, cursor, limit }],
    queryFn: async () =>
      posts.getPostsUseCase.execute({ postType, limit, cursor }),
    retry: 3,
  });
};
