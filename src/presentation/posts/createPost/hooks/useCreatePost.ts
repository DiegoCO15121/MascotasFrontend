import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useMutation } from "@tanstack/react-query";
import { PostDataType } from "../types/post.types";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useRouter } from "expo-router";

export const useCreatePost = () => {
  const { posts } = useAppContainer();
  const { showToast } = useAppToast();
  const router = useRouter();

  return useMutation({
    mutationFn: async ({
      data,
      images,
    }: {
      data: PostDataType;
      images: string[];
    }) => posts.createPostUseCase.execute(data, images),

    onSuccess: () => {
      showToast({
        title: "Post Creado",
        description: "",
        duration: 5000,
      });
      
      router.replace("/(protected)/(tabs)/posts");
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
