import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider"
import { useMutation } from "@tanstack/react-query"

export const useUpdateProfile = () => {
    const {profile} = useAppContainer()

    return useMutation({mutationFn: async () => profile.updateProfileUseCase.execute()})
}