import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDeletePost = () => {
  const { posts } = useAppContainer();
  const { showToast } = useAppToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) =>
      posts.deletePostUseCase.execute(postId),

    onSuccess: () => {
      showToast({
        title: "Post Ellminado",
        description: "",
        duration: 5000,
      });

      queryClient.cancelQueries({ queryKey: ["posts"] });
      queryClient.refetchQueries({ queryKey: ["posts"] });
    },

    onError: (error) => {
      showToast({
        title: "Error",
        type: "error",
        description: error.message,
      });
    },
  });
};
