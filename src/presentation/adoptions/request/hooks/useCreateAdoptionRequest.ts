import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { CreateAdoptionRequestData } from "@/domain/adoption/dto/createAdoptionRequestData";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";

export const useCreateAdoptionRequest = () => {
  const { adoption } = useAppContainer();
  const { showToast } = useAppToast();
  const router = useRouter()

  return useMutation({
    mutationFn: async ({
      data,
      postId,
    }: {
      data: CreateAdoptionRequestData;
      postId: string;
    }) =>
      adoption.createAdoptionRequestUseCase.execute({
        data,
        petPostId: postId,
      }),

    onSuccess: () => {
      showToast({
        title: "Petición enviada",
        description: "Te avisaremos cuando haya una respuesta",
        duration: 6000,
      });

      router.replace('/adoption')
    },

    onError: (error) => {

      console.log(error)
      showToast({
        title: "Error al enviar la petición",
        type: "error",
      });
    },
  });
};
