import { useAppContainer } from "@/core/providers/create-app-container/AppContainerProvider";
import { BREED_SPECIE } from "@/domain/breed/enum";
import { useQuery } from "@tanstack/react-query";

export const useGetBreeds = ({
  search,
  limit = 5,
  specie = BREED_SPECIE.DOG,
}: {
  search?: string;
  limit?: number;
  specie?: BREED_SPECIE;
}) => {
  const { breeds } = useAppContainer();

  return useQuery({
    queryKey: ["breeds", { search, limit, specie }],
    queryFn: async () => breeds.getBreedsUseCase.execute(search, limit, specie),
  });
};
