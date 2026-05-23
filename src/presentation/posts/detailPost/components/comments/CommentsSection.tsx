import React, { useEffect, useState } from "react";
import { CommentItem } from "../../interface/CommentItem";
import { useGetComments } from "../../hooks/comments/useGetComments";
import { rootComments } from "../../utils/rootComments";
import CommentCard from "./CommentCard";
import { FlashList } from "@shopify/flash-list";
import { View } from "react-native";

export default function CommentsSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<CommentItem[]>([]);

  const { data } = useGetComments({ petPostId: postId });

  useEffect(() => {
    if (data) {
      const rootedComments = rootComments({ response: data?.pages[0] });

      setComments(rootedComments);
    }
  }, [data]);

  return (
    <FlashList
      data={comments}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      contentContainerStyle={{}}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <CommentCard
          comment={item}
          /*   onExpand={expandComment} */
        />
      )}
    />
  );
}
