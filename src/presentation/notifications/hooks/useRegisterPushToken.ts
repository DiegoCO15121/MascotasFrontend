import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useMutation } from "@tanstack/react-query";

export const useRegisterPushToken = () => {
  const { notification } = useAppContainer();

  return useMutation({
    mutationFn: async (token: string) =>
      notification.registerPushTokenUseCase.execute(token),

    onSuccess: () => {
console.log('pushToken enviado correctamente')
    },

    onError: (error) => {
      console.log(error);
    },
  });
};
