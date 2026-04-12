import React, { PropsWithChildren } from "react";
import { useAuthSessionStore } from "@/store/authSession.store";
import { Redirect } from "expo-router";

export default function AuthGuard({ children }: PropsWithChildren) {
  const { isAuthenticated } = useAuthSessionStore();

  if (isAuthenticated) return <Redirect href={"/(protected)/(tabs)/home"} />;
  
  return <>{children}</>;
}
