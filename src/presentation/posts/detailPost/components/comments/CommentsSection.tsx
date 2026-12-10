import React, { useCallback, useEffect, useMemo, useState } from "react";
import { CommentItem } from "../../interface/CommentItem";
import { useGetComments } from "../../hooks/comments/useGetComments";
import { rootComments } from "../../utils/rootComments";
import CommentCard from "./CommentCard";
import { View } from "react-native";
import { BottomSheetFlatList } from "@/shared/ui/gluestack/bottomsheet";
import { removeNestedReplies } from "../../utils/removeRepliesRecursively";
import {
  reconcileRootComments,
  replaceCommentReplies,
} from "../../utils/commentThread";
import SecondarySpinner from "@/shared/loading/ui/SecondarySpinner";

export default function CommentsSection({ postId }: { postId: string }) {
  const [flatList, setFlatList] = useState<CommentItem[]>([]);

  const commentsQuery = useGetComments({ petPostId: postId });
  const allComments = useMemo(
    () => commentsQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [commentsQuery.data],
  );

  useEffect(() => {
    if (!commentsQuery.data) return;

    const rooted = rootComments({ response: allComments });
    setFlatList((current) => reconcileRootComments(current, rooted));
  }, [allComments, commentsQuery.data]);

  const [selectedCommentId, setSelectedCommentId] = useState<string>();

  const handleExpand = (comment: CommentItem) => {
    if (comment.expanded) {
      setFlatList((current) => {
        const withoutReplies = removeNestedReplies(current, comment.id);

        return withoutReplies.map((c) =>
          c.id === comment.id ? { ...c, expanded: false } : c,
        );
      });

      if (selectedCommentId === comment.id) {
        setSelectedCommentId(undefined);
      }

      return;
    }

    setSelectedCommentId(comment.id);
  };

  const repliesQuery = useGetComments({
    petPostId: postId,
    parentId: selectedCommentId,
    enabled: Boolean(selectedCommentId),
  });

  const allReplies = useMemo(
    () => repliesQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [repliesQuery.data],
  );

  useEffect(() => {
    if (!selectedCommentId) return;
    if (!repliesQuery.data) return;

    setFlatList((current) =>
      replaceCommentReplies(current, selectedCommentId, allReplies),
    );
  }, [allReplies, repliesQuery.data, selectedCommentId]);

  const handleEndReached = useCallback(() => {
    if (repliesQuery.hasNextPage && !repliesQuery.isFetchingNextPage) {
      repliesQuery.fetchNextPage();
      return;
    }

    if (commentsQuery.hasNextPage && !commentsQuery.isFetchingNextPage) {
      commentsQuery.fetchNextPage();
    }
  }, [commentsQuery, repliesQuery]);

  const isFetchingNextPage =
    commentsQuery.isFetchingNextPage || repliesQuery.isFetchingNextPage;

  return (
    <BottomSheetFlatList
      data={flatList}
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 16 }}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.4}
      ListFooterComponent={
        isFetchingNextPage ? <SecondarySpinner size={0.2} /> : null
      }
      renderItem={({ item }) => (
        <CommentCard comment={item} onExpand={handleExpand} />
      )}
    />
  );
}
