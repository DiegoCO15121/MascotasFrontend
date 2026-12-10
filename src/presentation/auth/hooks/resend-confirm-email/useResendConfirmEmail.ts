import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useAutoLoader } from "@/shared/loading/hooks/useAutoLoader";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";

export const useResendConfirmEmail = () => {
  const { showToast } = useAppToast();
  const { auth } = useAppContainer();

  const { mutate, isPending } = useMutation({
    mutationFn: (data: string) => auth.resendVerifyEmailUseCase.execute(data),
    onSuccess: () => {
      showToast({
        title: "Email Enviado Correctamente",
        description: "Revisa tu correo",
      });
    },
    onError: (error) => {
      showToast({
        type: "error",
        title: "Error",
        description: error.message,
      });
    },
  });

  useAutoLoader(isPending);

  const handleResendEmail = (email: string | null) => {
    if (!email) return;
    mutate(email);
  };

  return { handleResendEmail };
};
