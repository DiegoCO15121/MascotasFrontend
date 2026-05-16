import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { REQUEST_STATUS } from "@/domain/adoption/enums";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUpdateAdoptionRequest = () => {
  const { adoption } = useAppContainer();
  const { showToast } = useAppToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      requestId,
      status,
    }: {
      requestId: string;
      status: REQUEST_STATUS;
    }) => adoption.updateAdoptionRequestUseCase.execute({ requestId, status }),

    onSuccess: () => {
      showToast({
        title: "Estado actualizado correctamente",
        description: "",
        duration: 3000,
      });

      queryClient.invalidateQueries({ queryKey: ["myAdoptionRequests"] });
      queryClient.invalidateQueries({
        queryKey: ["myReceivedAdoptionRequest"],
      });
      queryClient.invalidateQueries({ queryKey: ["RequestDetail"] });
    },

    onError: (error) => {
      showToast({ title: "Error", description: error.message, type: "error" });
    },
  });
};
