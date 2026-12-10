import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useQuery } from "@tanstack/react-query";

export const useGetAdoptionRequestDetail = (adoptionRequestId: string) => {
  const { adoption } = useAppContainer();

  return useQuery({
    queryKey: ["RequestDetail", {adoptionRequestId}],
    queryFn: async () =>
      adoption.getAdoptionRequestDetailUseCase.execute(adoptionRequestId),
    retry: 3,
    enabled: !!adoptionRequestId
  });
};
