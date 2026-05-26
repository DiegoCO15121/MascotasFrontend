import React, { useEffect, useState } from "react";
import { CommentItem } from "../../interface/CommentItem";
import { useGetComments } from "../../hooks/comments/useGetComments";
import { rootComments } from "../../utils/rootComments";
import CommentCard from "./CommentCard";
import { View } from "react-native";
import { mappedReplies } from "../../utils/mappedReplies";
import { BottomSheetFlatList } from "@/shared/ui/gluestack/bottomsheet";
import { removeNestedReplies } from "../../utils/removeRepliesRecursively";

export default function CommentsSection({ postId }: { postId: string }) {
  const [flatList, setFlatList] = useState<CommentItem[]>([]);

  const { data } = useGetComments({ petPostId: postId });
  const allComments = data?.pages.flatMap((page) => page.data) ?? [];

  useEffect(() => {
    if (!data) return;

    const rooted = rootComments({ response: allComments });

    setFlatList((current) => {
      if (current.length === 0) return rooted;

      const currentIds = new Set(current.map((c) => c.id));
      const newRoots = rooted.filter((c) => !currentIds.has(c.id));
      if (newRoots.length === 0) return current;
      return [...current, ...newRoots];
    });
  }, [data]);

  const [selectedCommentId, setSelectedCommentId] = useState<string>();

  const handleExpand = (comment: CommentItem) => {
    if (comment.expanded) {
      setFlatList((current) => {
        const withoutReplies = removeNestedReplies(current, comment.id);

        return withoutReplies.map((c) =>
          c.id === comment.id ? { ...c, expanded: false } : c,
        );
      });

      return;
    }

    setSelectedCommentId(comment.id);
  };

  const repliesQuery = useGetComments({
    petPostId: postId,
    parentId: selectedCommentId,
  });

  const allReplies =
    repliesQuery.data?.pages.flatMap((page) => page.data) ?? [];

  useEffect(() => {
    if (!selectedCommentId) return;
    if (!allReplies.length) return;

    setFlatList((current) => {
      const parentIndex = current.findIndex((c) => c.id === selectedCommentId);
      if (parentIndex === -1) return current;

      const parentComment = current[parentIndex];

      const newReplies = mappedReplies({
        replies: allReplies,
        comment: { ...parentComment, expanded: true },
      });

      const withoutOldReplies = current.filter(
        (c) => c.parentId !== selectedCommentId,
      );

      const newParentIndex = withoutOldReplies.findIndex(
        (c) => c.id === selectedCommentId,
      );

      return [
        ...withoutOldReplies.slice(0, newParentIndex),
        { ...parentComment, expanded: true },
        ...newReplies,
        ...withoutOldReplies.slice(newParentIndex + 1),
      ];
    });
  }, [allReplies, selectedCommentId]);

  return (
    <BottomSheetFlatList
      data={flatList}
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 16 }}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator
      renderItem={({ item }) => (
        <CommentCard comment={item} onExpand={handleExpand} />
      )}
    />
  );
}
