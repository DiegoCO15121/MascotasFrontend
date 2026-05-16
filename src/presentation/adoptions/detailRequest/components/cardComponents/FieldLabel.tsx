import { MaterialIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function FieldLabel({
  icon,
  label,
}: {
  icon: string;
  label: string;
}) {
  return (
    <View className="flex-row items-center gap-x-1 mb-1">
      <MaterialIcons name={icon as any} size={11} color="#888780" />
      <Text
        className="text-slate-400 font-semibold tracking-wider text-[13px]"
      
      >
        {label.toUpperCase()}
      </Text>
    </View>
  );
}
