import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { useQuery } from "@tanstack/react-query";

export const useGetAddress = ({ lat, lng }: { lat: number; lng: number }) => {
  const { address } = useAppContainer();

  return useQuery({
    queryKey: ["address", lat, lng],
    queryFn: async () => address.getAddressUseCase.execute({ lat, lng }),
    retry: false,
    enabled: !!lat && !!lng
  });
};
