import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { CreateCommentDto } from "@/domain/comment/dto/createCommentDto";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useCreateComment = () => {
  const { comment } = useAppContainer();
  const queryClient = useQueryClient();
  const { showToast } = useAppToast();

  return useMutation({
    mutationFn: async (data: CreateCommentDto) =>
      comment.createCommentUseCase.execute(data),
    onSuccess: () => {

      queryClient.invalidateQueries({ queryKey: ["comments"] });
      queryClient.invalidateQueries({ queryKey: ["postById"] });

      queryClient.refetchQueries({ queryKey: ["comments"] });
      queryClient.refetchQueries({ queryKey: ["postById"] });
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
