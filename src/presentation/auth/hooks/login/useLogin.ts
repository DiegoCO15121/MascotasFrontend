import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { LoginFormValuesType } from "../../forms/login/login.types";
import { createAuthContainer } from "@/infrastructure/auth/container/authContainer";

export const useLogin = () => {
  const { showToast } = useAppToast();
  const router = useRouter();
  const {loginUseCase} = createAuthContainer();

  return useMutation({
    mutationFn: async (data: LoginFormValuesType) => loginUseCase.execute(data),
    onSuccess: (data) => {
      showToast({
        title: "¡Bienvenido!",
        description: "Sesión Iniciada correctamente",
      });
      router.replace("/(protected)/(tabs)/home");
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
