import { UpdateProfileDto } from "@/application/profile/dto/updateProfileDto";
import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { USER_TYPES } from "@/domain/user/enums/User";
import { useAppToast } from "@/shared/ui/toast/useAppToast";
import { useMutation } from "@tanstack/react-query";

export const useUpdateProfile = () => {
  const { profile } = useAppContainer();
  const { showToast } = useAppToast();

  return useMutation({
    mutationFn: async ({
      data,
      userType,
      newProfileImg
    }: {
      data: UpdateProfileDto;
      userType: USER_TYPES;
      newProfileImg?: boolean
    }) =>
      profile.updateProfileUseCase.execute({
        userType,
        personData: data,
        newProfileImg
      }),

    onSuccess: () => {
      showToast({
        title: "Perfil Actualizado Correctamente",
        description: "",
        duration: 5000,
      });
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
