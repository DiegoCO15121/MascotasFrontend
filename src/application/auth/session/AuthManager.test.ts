import assert from "node:assert/strict";
import test from "node:test";
import { RefreshSessionUseCase } from "./refreshSessionUseCase";
import { AuthManagerImpl } from "./AuthManager";

test("shares one refresh between concurrent requests", async () => {
  let calls = 0;
  let finishRefresh!: () => void;
  const refreshSession = {
    execute: () => {
      calls += 1;
      return new Promise<void>((resolve) => {
        finishRefresh = resolve;
      });
    },
  } as RefreshSessionUseCase;
  const manager = new AuthManagerImpl(refreshSession);

  const first = manager.refreshToken();
  const second = manager.refreshToken();

  assert.equal(first, second);
  assert.equal(calls, 1);

  finishRefresh();
  await Promise.all([first, second]);
});

test("rejects every waiter and allows a later refresh retry", async () => {
  let calls = 0;
  let shouldFail = true;
  const refreshSession = {
    execute: async () => {
      calls += 1;
      if (shouldFail) throw new Error("refresh failed");
    },
  } as RefreshSessionUseCase;
  const manager = new AuthManagerImpl(refreshSession);

  const first = manager.refreshToken();
  const second = manager.refreshToken();

  assert.equal(first, second);
  await assert.rejects(Promise.all([first, second]), /refresh failed/);
  assert.equal(calls, 1);

  shouldFail = false;
  await manager.refreshToken();
  assert.equal(calls, 2);
});
