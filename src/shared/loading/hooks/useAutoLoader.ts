import { useEffect } from "react";
import { useSpinnerStore } from "../store/spinner.store";

export const useAutoLoader = (isPending: boolean) => {
  const { setIsLoading } = useSpinnerStore();

  useEffect(() => {
    setIsLoading(isPending);

    return () => setIsLoading(false);
  }, [isPending]);
};
