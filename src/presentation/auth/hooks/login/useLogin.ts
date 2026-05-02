import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { LoginFormValuesType } from "../../forms/login/login.types";
import { useAuthSessionStore } from "@/store/authSession.store";
import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";

export const useLogin = () => {
  const { showToast } = useAppToast();
  const router = useRouter();
  const { auth } = useAppContainer();
  const { setAuth } = useAuthSessionStore();

  return useMutation({
    mutationFn: async (data: LoginFormValuesType) => auth.loginUseCase.execute(data),
    retry: false,
    onSuccess: (data) => {
      showToast({
        title: "¡Bienvenido!",
        description: "Sesión Iniciada correctamente",
      });
      setAuth(true);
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
