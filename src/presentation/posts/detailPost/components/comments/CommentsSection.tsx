import { View, Text } from "react-native";
import React, { useState } from "react";
import { CommentItem } from "../../interface/CommentItem";

export default function CommentsSection() {
  const [comments, setComments] = useState<CommentItem[]>([]);
  return (
    <View>
      <Text>CommentsSection</Text>
    </View>
  );
}
