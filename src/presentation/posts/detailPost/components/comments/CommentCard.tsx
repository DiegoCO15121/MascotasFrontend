import { Pressable, View } from "react-native";
import { CommentItem } from "../../interface/CommentItem";
import { Text } from "react-native";
import { Image } from "react-native";
import NoProfilePicture from "@/shared/ui/icons/NoProfilePicture";
import { useCurrentCommentStore } from "@/presentation/posts/shared/store/currentCommentStore";

type CommentCardProps = {
  comment: CommentItem;
  onExpand: (comment: CommentItem) => void;
};

export default function CommentCard({ comment, onExpand }: CommentCardProps) {
  const { setCurrentComment } = useCurrentCommentStore();

  return (
    <View
      className={`rounded-xl p-3 gap-y-3 ${comment.depth > 0 && "border-l border-slate-500"}`}
      style={{ marginLeft: comment.depth * 20 }}
    >
      <View className="flex-row gap-x-5">
        <View className="size-15 rounded-full overflow-hidden bg-slate-100 dark:bg-neutral-950 shrink-0">
          {comment.profileImageUrl ? (
            <Image
              source={{ uri: comment.profileImageUrl }}
              resizeMode="cover"
              className="w-full h-full"
            />
          ) : (
            <View className="w-full h-full items-center justify-center">
              <NoProfilePicture />
            </View>
          )}
        </View>

        <View className="flex-1">
          <Text className="text-primary-color font-bold text-md">
            {comment.userName}
          </Text>
          <Text className="text-foreground text-[14px] shrink">
            {comment.content}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between">
        <Pressable onPress={() => setCurrentComment(comment)}>
          <Text className="text-slate-400 text-[13px]">Responder</Text>
        </Pressable>

        {comment.childrenCount > 0 && (
          <Pressable onPress={() => onExpand(comment)}>
            <Text className="text-slate-400 text-[13px]">
              {comment.expanded
                ? "Ocultar respuesta(s)"
                : `Ver ${comment.childrenCount} respuesta(s)`}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
