import { loginUseCase } from "@/infrastructure/auth/container/authContainer";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { LoginFormValuesType } from "../../forms/login/login.types";
import { routingQueue } from "expo-router/build/global-state/routing";

export const useLogin = () => {
  const { showToast } = useAppToast();
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: LoginFormValuesType) => loginUseCase.execute(data),
    onSuccess: () => {
      showToast({
        title: "¡Bienvenido!",
        description: "Sesión Iniciada correctamente",
      });

      router.replace("/(protected)/home");
    },

    onError: (error) => {
      showToast({
        title: "Error",
        type: "error",
        description: error.message,
      });

      error.message.includes("Verifica") &&
        router.replace("/auth/confirmEmail");
    },
  });
};
