import assert from "node:assert/strict";
import test from "node:test";
import { CommentItem } from "../interface/CommentItem";
import {
  reconcileRootComments,
  replaceCommentReplies,
} from "./commentThread";

const comment = (
  id: string,
  overrides: Partial<CommentItem> = {},
): CommentItem => ({
  id,
  userId: `user-${id}`,
  parentId: null,
  content: id,
  userName: id,
  profileImageUrl: "",
  createdAt: new Date("2026-01-01T00:00:00.000Z"),
  childrenCount: 0,
  depth: 0,
  expanded: false,
  ...overrides,
});

test("refreshes root data without collapsing loaded replies", () => {
  const current = [
    comment("root", { childrenCount: 1, expanded: true }),
    comment("reply", { parentId: "root", depth: 1 }),
  ];
  const freshRoots = [comment("root", { childrenCount: 2 })];

  const result = reconcileRootComments(current, freshRoots);

  assert.equal(result[0].childrenCount, 2);
  assert.equal(result[0].expanded, true);
  assert.equal(result[1].id, "reply");
});

test("replaces stale descendants when the same comment is expanded again", () => {
  const current = [
    comment("root", { childrenCount: 1 }),
    comment("old-reply", { parentId: "root", depth: 1 }),
    comment("old-nested", { parentId: "old-reply", depth: 2 }),
  ];
  const replies = [comment("fresh-reply")];

  const result = replaceCommentReplies(current, "root", replies);

  assert.deepEqual(
    result.map(({ id }) => id),
    ["root", "fresh-reply"],
  );
  assert.equal(result[0].expanded, true);
  assert.equal(result[1].parentId, "root");
  assert.equal(result[1].depth, 1);
});
