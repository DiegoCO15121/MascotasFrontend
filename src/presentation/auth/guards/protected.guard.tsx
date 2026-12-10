import { useAuthSessionStore } from "@/store/authSession.store";
import { Redirect } from "expo-router";
import React, { PropsWithChildren } from "react";

export default function ProtectedGuard({ children }: PropsWithChildren) {
  const { isAuthenticated } = useAuthSessionStore();

  if (!isAuthenticated) return <Redirect href={"/auth/login"} />;
  return <>{children}</>;
}
