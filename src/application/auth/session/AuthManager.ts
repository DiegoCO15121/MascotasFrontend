import { AuthManager } from "@/core/contracts";
import { RefreshSessionUseCase } from "./refreshSessionUseCase";

export class AuthManagerImpl implements AuthManager {
  private refreshPromise: Promise<void> | null = null;

  constructor(private refresSession: RefreshSessionUseCase) {}

  refreshToken(): Promise<void> {
    if (!this.refreshPromise) {
      this.refreshPromise = this.refresSession
        .execute()
        .finally(() => {
          this.refreshPromise = null;
        });
    }

    return this.refreshPromise;
  }
}
