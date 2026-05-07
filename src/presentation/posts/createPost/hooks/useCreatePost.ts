import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useMutation } from "@tanstack/react-query";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useRouter } from "expo-router";
import { CreatePostData } from "@/domain/post/dto/createPostData";

export const useCreatePost = () => {
  const { posts } = useAppContainer();
  const { showToast } = useAppToast();
  const router = useRouter();

  return useMutation({
    mutationFn: async ({
      data,
      images,
    }: {
      data: CreatePostData;
      images: string[];
    }) => posts.createPostUseCase.execute(data, images),

    onSuccess: () => {
      showToast({
        title: "Post Creado",
        description: "",
        duration: 5000,
      });

      router.replace("/(protected)/(tabs)/home");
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
