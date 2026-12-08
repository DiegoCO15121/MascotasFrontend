import Entypo from "@expo/vector-icons/Entypo";
import { View, Text } from "react-native";

type NotificationCardProps = {
  id: string;
  title: string;
  body: string;
};

export default function NotificationCard({
  id,
  title,
  body,
}: NotificationCardProps) {
  return (
    <View
      className="border-l-3 rounded-xl p-5 border-primary-color bg-primary-color/30 flex-row
          gap-x-6 items-center"
    >
      <View className="bg-primary-color/35 rounded-full p-2">
        <Entypo name="megaphone" size={35} color="#80c8ed" />
      </View>

      <View className="gap-y-3  flex-1">
        <Text className="text-2xl font-bold text-slate-700 dark:text-neutral-100">{title}</Text>
        <Text className="shrink text-slate-700 dark:text-neutral-100">{body}</Text>
      </View>
    </View>
  );
}
