import { ErrorLink } from "@apollo/client/link/error";
import { Observable } from "@apollo/client/core";
import { CombinedGraphQLErrors, CombinedProtocolErrors } from "@apollo/client/errors";
import { AuthManager } from "../contracts/authManager";

export const createErrorLink = (authManager: AuthManager) =>
  new ErrorLink(({ error, operation, forward }) => {
    if (CombinedGraphQLErrors.is(error)) {
      for (const err of error.errors) {
        if (err.extensions?.code === "UNAUTHENTICATED") {
          return new Observable((observer) => {
            authManager
              .refreshToken()
              .then(() => {
                const sub = forward(operation).subscribe({
                  next: observer.next.bind(observer),
                  error: observer.error.bind(observer),
                  complete: observer.complete.bind(observer),
                });
                return () => sub.unsubscribe();
              })
              .catch((e) => observer.error(e));
          });
        }
      }
    }

    if (CombinedProtocolErrors.is(error)) {
      console.error("[Protocol error]:", error);
      return;
    }

    if (error) {
      const isAbortOrNetwork =
        error.name === "AbortError" ||
        error.message?.includes("aborted") ||
        error.message?.includes("Network request failed") ||
        error.message?.includes("Failed to fetch");

      if (isAbortOrNetwork) {
        return forward(operation);
      }
    }
  });