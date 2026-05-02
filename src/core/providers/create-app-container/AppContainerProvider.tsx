import { createAppContainer } from "@/core/di/container";
import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useMemo,
} from "react";

type AppContainer = ReturnType<typeof createAppContainer>;

const AppContainerContext = createContext<AppContainer | null>(null);

export const AppContainerProvider = ({ children }: PropsWithChildren) => {
  const container = useMemo(() => createAppContainer(), []);

  return (
    <AppContainerContext.Provider value={container}>
      {children}
    </AppContainerContext.Provider>
  );
};

export const useAppContainer = (): AppContainer => {
  const context = useContext(AppContainerContext);

  if (!context) {
    throw new Error(
      "useAppContainer must be used within AppContainerProvider"
    );
  }

  return context;
};