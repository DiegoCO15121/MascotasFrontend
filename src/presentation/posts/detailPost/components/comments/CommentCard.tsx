import { Pressable, View } from "react-native";
import { CommentItem } from "../../interface/CommentItem";
import { Text } from "react-native";
import { Image } from "react-native";
import NoProfilePicture from "@/shared/ui/icons/NoProfilePicture";

export default function CommentCard({ comment }: { comment: CommentItem }) {
  console.log(comment);
  return (
    <View className=" rounded-xl p-3 gap-y-3">
      <View className="flex-row gap-x-5">
        <View className="size-17 rounded-full overflow-hidden bg-slate-100 shrink-0">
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
            <Text className="text-primary-color font-bold text-md">{comment.userName}</Text>
            <Text className="text-white text-[14px] shrink">{comment.content} </Text>
        </View>
      </View>

      <View className="flex-row justify-between">
          <Pressable>
            <Text className="text-slate-400 text-[13px]">Responder</Text>
          </Pressable>

          <Pressable>
            <Text className="text-slate-400 text-[13px]">Ver respuestas({comment.childrenCount})</Text>
          </Pressable>
      </View>

    </View>
  );
}
