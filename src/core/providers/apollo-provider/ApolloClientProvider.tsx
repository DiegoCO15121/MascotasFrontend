import { createAppApolloClient } from "@/bootstrap/apollo";
import { ApolloProvider } from "@apollo/client/react";
import React, { PropsWithChildren, useMemo } from "react";

export default function ApolloClientProvider({ children }: PropsWithChildren) {
  const client = useMemo(() => createAppApolloClient(), []);
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
