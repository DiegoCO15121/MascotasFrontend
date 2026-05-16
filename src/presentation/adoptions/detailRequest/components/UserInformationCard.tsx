import { View, Text } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type UserInformationCardProps = {
  label: string;
  value: string;
  iconName?: React.ComponentProps<typeof MaterialIcons>["name"];
};

export default function UserInformationCard({
  label,
  value,
  iconName,
}: UserInformationCardProps) {
  return (
    <View className="bg-slate-200 rounded-full p-3 flex-row gap-x-3 items-center">
      <View className="bg-white rounded-full p-3 justify-center items-center">
        <MaterialIcons name={iconName} size={20} color={'#007595'} />
      </View>

      <View className="gap-y-1 flex-1">
        <Text className="uppercase font-bold text-xs text-slate-400">{label}</Text>
        <Text className="font-bold text-md shrink text-justify">{value}</Text>
      </View>
    </View>
  );
}
