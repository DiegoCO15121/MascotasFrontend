import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { USER_TYPES } from "@/domain/user/enums/User";
import { useQuery } from "@tanstack/react-query";

export const useGetProfile = ({
  userId,
  userType,
}: {
  userId: string;
  userType: USER_TYPES;
}) => {
  const { profile } = useAppContainer();

  return useQuery({
    queryKey: ["getProfile", { userId }],
    queryFn: async () =>
      profile.getProfileUseCase.execute({ userId, userType }),
    enabled: !!userId,
    retry: 3,
  });
};
