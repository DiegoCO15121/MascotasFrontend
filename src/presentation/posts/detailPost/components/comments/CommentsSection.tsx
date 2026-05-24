import React, { useEffect, useState } from "react";
import { CommentItem } from "../../interface/CommentItem";
import { useGetComments } from "../../hooks/comments/useGetComments";
import { rootComments } from "../../utils/rootComments";
import CommentCard from "./CommentCard";
import { FlashList } from "@shopify/flash-list";
import { View } from "react-native";
import { mappedReplies } from "../../utils/mappedReplies";

export default function CommentsSection({ postId }: { postId: string }) {
  // Root Comments
  const [newRootedComments, setNewRootedComments] = useState<CommentItem[]>([]);
  const { data } = useGetComments({ petPostId: postId });
  const allComments = data?.pages.flatMap((page) => page.data) ?? [];
  const comments = allComments.map((item) => ({ ...item }));
  useEffect(() => {
    if (data) {
      const rootedComments = rootComments({ response: comments });
      setNewRootedComments(rootedComments);
    }
  }, [data]);

  // Replies Comments
  const [selectedCommentId, setSelectedCommentId] = useState<string>();
  const repliesQuery = useGetComments({
    petPostId: postId,
    parentId: selectedCommentId,
  });
  const allReplies =
    repliesQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const replies = allReplies.map((item) => ({ ...item }));

  const handleExpand = (comment: CommentItem) => {
    if (comment.expanded) return;

    setSelectedCommentId(comment.id);

    const newReplies = mappedReplies({ replies, comment });

    setNewRootedComments((current) => {
      const parentIndex = current.findIndex((c) => c.id === comment.id);

      return [
        ...current.slice(0, parentIndex + 1),

        ...newReplies,

        ...current.slice(parentIndex + 1),
      ];
    });
  };

  //Create Comments

  return (
    <FlashList
      data={newRootedComments}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      contentContainerStyle={{}}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CommentCard
          comment={item}
          onExpand={handleExpand}
        />
      )}
    />
  );
}
