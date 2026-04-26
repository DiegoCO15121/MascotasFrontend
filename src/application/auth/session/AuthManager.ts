import { AuthManager } from "@/core/contracts/AuthManager";
import { RefreshSessionUseCase } from "./refreshSessionUseCase";



export class AuthManagerImpl implements AuthManager {
  private isRefreshing = false;
  private pendingRequests: (() => void)[] = [];

  constructor(private refresSession: RefreshSessionUseCase) {}

  async refreshToken() {
    if (this.isRefreshing) {
      return new Promise<void>((resolve) => {
        this.pendingRequests.push(resolve);
      });
    }

    this.isRefreshing = true;

    try {
      await this.refresSession.execute();

      this.pendingRequests.forEach((resolve) => resolve());
      this.pendingRequests = [];
    } catch (error) {
      throw error;
    } finally {
      this.isRefreshing = false;
    }
  }
}
