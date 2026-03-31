import { registerUseCase } from "@/infrastructure/auth/container/authContainer";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { RegisterDataType } from "@/application/auth/register/registerData";

export const useRegister = () => {
  const { showToast } = useAppToast();
  const router = useRouter();

  return useMutation({
    mutationFn: async (data: RegisterDataType) => registerUseCase.execute(data),
    retry: false,
    onSuccess: () => {
      showToast({
        title: "¡Registro Exitoso!",
        description: "Confirma tu email en el correo que mandamos",
      });

      router.replace("/auth/login");
    },
    onError: (error) => {
      showToast({
        title: "Error",
        type: "error",
        description: error.message,
      });
    },
  });
};
