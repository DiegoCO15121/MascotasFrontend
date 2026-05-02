import { useMutation } from "@tanstack/react-query";
import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useRouter } from "expo-router";

export const useConfirmEmail = () => {
  const { showToast } = useAppToast();
  const router = useRouter();
  const { auth } = useAppContainer();

  return useMutation({
    mutationFn: ({ email, token }: { email: string; token: string }) =>
      auth.verifyEmailUseCase.execute(email, token),
    onSuccess: () => {
      showToast({
        title: "Email Verificado Correctamente",
        description: "Ahora puedes iniciar sesión",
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
