import { Feather } from "@expo/vector-icons";
import { Text, View } from "react-native";

type SelectionBadgeProps = {
  name: string;
};

export function SelectionBadge({ name }: SelectionBadgeProps) {
  return (
    <View className="flex-row items-center mt-1">
      <View className="bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full flex-row items-center gap-x-1">
        <Feather name="check-circle" size={16} color="#80c8ed" />
        <Text className="text-primary-color text-md font-medium">{name}</Text>
      </View>
    </View>
  );
}
