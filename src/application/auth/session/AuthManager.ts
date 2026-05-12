import { AuthManager } from "@/core/contracts";
import { RefreshSessionUseCase } from "./refreshSessionUseCase";

export class AuthManagerImpl implements AuthManager {
  constructor(private refreshSession: RefreshSessionUseCase) {}

  async refreshToken(): Promise<void> {
    await this.refreshSession.execute();
  }
}