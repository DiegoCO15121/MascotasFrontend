import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useQuery } from "@tanstack/react-query";

export const useGetPostById = (id: string) => {
  const { posts } = useAppContainer();

  return useQuery({
    queryKey: ["postById", id],
    queryFn: async () => posts.GetPostByIdUseCase.execute(id),
  });
};
