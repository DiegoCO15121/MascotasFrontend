import { PropsWithChildren, useEffect } from "react";
import { useAuthSessionStore } from "@/store/authSession.store";
import { useSpinnerStore } from "@/shared/loading/store/spinner.store";
import { useAppContainer } from "../create-app-container/AppContainerProvider";

export default function RehydrateSessionProvider({
  children,
}: PropsWithChildren) {
  const { setAuth } = useAuthSessionStore();
  const { setIsLoading } = useSpinnerStore();
  const { auth } = useAppContainer();

  useEffect(() => {
    const init = async () => {
      setIsLoading(false);

      try {
        await auth.refreshSessionUseCase.execute();
        setAuth(true);
      } catch (error) {
        console.log("ERROR REFRESH:", error);
        setAuth(false);
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  return <>{children}</>;
}
