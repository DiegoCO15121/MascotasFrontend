import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { RegisterDataType } from "@/application/auth/register/registerData";
import { createAuthContainer } from "@/infrastructure/auth/container/authContainer";

export const useRegister = () => {
  const { showToast } = useAppToast();
  const router = useRouter();
  const {registerUseCase} = createAuthContainer()


  return useMutation({
    mutationFn: async (data: RegisterDataType) => registerUseCase.execute(data),
    retry: false,
    onSuccess: () => {
      showToast({
        title: "¡Registro Exitoso!",
        description: "Confirma tu email en el correo que mandamos",
        duration: 5000,
      });
      router.replace("/auth/confirmEmail");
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
