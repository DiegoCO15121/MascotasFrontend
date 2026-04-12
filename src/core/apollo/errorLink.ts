// core/apollo/errorLink.ts
import { ErrorLink } from "@apollo/client/link/error";
import { Observable } from "@apollo/client/core";
import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { AuthManager } from "../contracts/AuthManager";

export const createErrorLink = (authManager: AuthManager) =>
  new ErrorLink(({ error, operation, forward }) => {
    if (!CombinedGraphQLErrors.is(error)) return;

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
            .catch((e) => {
              observer.error(e);
            });
        });
      }
    }
  });