import { PropsWithChildren, useEffect, useMemo } from "react";
import { useAuthSessionStore } from "@/store/authSession.store";
import { createAuthContainer } from "@/infrastructure/auth/container/authContainer";
import { useSpinnerStore } from "@/shared/loading/store/spinner.store";

export default function RehydrateSessionProvider({
  children,
}: PropsWithChildren) {
  const { setAuth } = useAuthSessionStore();
  const { setIsLoading } = useSpinnerStore();
  const auth = useMemo(() => createAuthContainer(), []);
  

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
