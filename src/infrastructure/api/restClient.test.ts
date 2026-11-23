import assert from "node:assert/strict";
import test from "node:test";
import { AxiosHeaders, InternalAxiosRequestConfig } from "axios";
import { applyAccessToken } from "./applyAccessToken";

test("adds the access token without replacing an explicit auth token", () => {
  const regularRequest = applyAccessToken(
    { headers: new AxiosHeaders() } as InternalAxiosRequestConfig,
    "access-token",
  );
  const refreshRequest = applyAccessToken(
    {
      headers: new AxiosHeaders({ Authorization: "Bearer refresh-token" }),
    } as InternalAxiosRequestConfig,
    "access-token",
  );

  assert.equal(regularRequest.headers.Authorization, "Bearer access-token");
  assert.equal(refreshRequest.headers.Authorization, "Bearer refresh-token");
});
