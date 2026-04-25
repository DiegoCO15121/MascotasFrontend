import { createAuthContainer } from "@/infrastructure/auth/container/authContainer";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";

export const useLogOut = () => {
  const { logOutUseCase } = createAuthContainer();
  const router = useRouter();
  const { showToast } = useAppToast();

  return useMutation({
    mutationFn: logOutUseCase.excute,
    onSuccess: () => {
      showToast({
        title: "¡Hasta Pronto!",
        description: "Sesión Cerrada Correctamente",
      });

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
