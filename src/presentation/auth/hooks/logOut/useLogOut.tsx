import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useAuthSessionStore } from "@/store/authSession.store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";

export const useLogOut = () => {
  const { auth } = useAppContainer();
  const router = useRouter();
  const { showToast } = useAppToast();
  const { setAuth } = useAuthSessionStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => auth.logOutUseCase.excute(),
    onSuccess: () => {
      showToast({
        title: "¡Hasta Pronto!",
        description: "Sesión Cerrada Correctamente",
      });

      queryClient.invalidateQueries({ queryKey: ["myAdoptionRequests"] });
      queryClient.invalidateQueries({
        queryKey: ["myReceivedAdoptionRequest"],
      });
      queryClient.invalidateQueries({ queryKey: ["RequestDetail"] });

      setAuth(false);
      router.replace("/auth/login");
    },
    onError: (error) => {
      showToast({
        type: "error",
        title: "Error",
        description: error.message,
      });
    },
  });
};
