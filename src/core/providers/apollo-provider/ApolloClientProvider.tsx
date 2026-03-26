import { client } from "@/core/apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import React, { PropsWithChildren } from "react";

export default function ApolloClientProvider({ children }: PropsWithChildren) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
