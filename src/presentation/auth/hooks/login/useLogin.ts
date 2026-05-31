import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { LoginFormValuesType } from "../../forms/login/login.types";
import { useAuthSessionStore } from "@/store/authSession.store";
import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import {
  ensureNotificationPermission,
  getPushToken,
} from "@/infrastructure/device/push-notifications";
import { useRegisterPushToken } from "@/presentation/notifications/hooks/useRegisterPushToken";

export const useLogin = () => {
  const { showToast } = useAppToast();
  const router = useRouter();
  const { auth } = useAppContainer();
  const { setAuth } = useAuthSessionStore();
  const { mutate } = useRegisterPushToken();

  return useMutation({
    mutationFn: async (data: LoginFormValuesType) =>
      auth.loginUseCase.execute(data),
    retry: false,
    onSuccess: async () => {
      showToast({
        title: "¡Bienvenido!",
        description: "Sesión Iniciada correctamente",
      });
      setAuth(true);

      try {
        const hasPermission = await ensureNotificationPermission();

        if (hasPermission) {
          const pushToken = await getPushToken();

          mutate(pushToken);
        }
      } catch (error) {
        console.error(error);
      }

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
