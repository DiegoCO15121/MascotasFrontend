import { resendVerifyEmailUseCase } from "@/infrastructure/auth/container/authContainer";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";

export const useResendConfirmEmail = () => {
  const { showToast } = useAppToast();
  const router = useRouter();

  const {mutate} =  useMutation({
    mutationFn: (data: string) => resendVerifyEmailUseCase.execute(data),
    
    onSuccess: () => {
      showToast({
        title: "Email Enviado Correctamente",
        description: "Revisa tu correo",
      });

      router.replace("/auth/login");
    },
    onError: (error) => {
      showToast({
        title: "Error",
        description: error.message,
      });
    },
  });


  const handleResendEmail = (email: string| null) => {
    if(!email) return
    mutate(email)
  }

  return {handleResendEmail}
};
