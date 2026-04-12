import { createAuthContainer } from "@/infrastructure/auth/container/authContainer";
import { useMutation } from "@tanstack/react-query";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useRouter } from "expo-router";

export const useConfirmEmail = () => {
  const { showToast } = useAppToast();
  const router = useRouter();
  const {verifyEmailUseCase} = createAuthContainer()

  return useMutation({
    mutationFn: ({email, token}:{email: string, token: string}) =>
      verifyEmailUseCase.execute(email, token),
    onSuccess: () => {
      showToast({
        title: "Email Verificado Correctamente",
        description: "Ahora puedes iniciar sesión",
      });

      router.replace("/auth/login");
    },
    onError: (error) => {
      showToast({
        type: 'error',
        title: "Error",
        description: error.message,
      });
    },
  });
};
