import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { UpdatePostData } from "@/domain/post/dto/updatePostData";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";

export const useUpdatePost = () => {
  const { posts } = useAppContainer();
  const { showToast } = useAppToast();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      data,
      postId,
    }: {
      data: UpdatePostData;
      postId: string;
    }) => posts.updatePostUseCase.execute({ data, postId }),

    onSuccess: () => {
      showToast({
        title: "Post Actualizado",
        description: "",
        duration: 5000,
      });

      queryClient.cancelQueries({ queryKey: ["posts"] });
      queryClient.refetchQueries({ queryKey: ["posts"] });  

      router.replace("/myPosts");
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
