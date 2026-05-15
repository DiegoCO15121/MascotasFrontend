import { View, Text } from "react-native";
import Octicons from "@expo/vector-icons/Octicons";

export default function PetHealtComponent({ text }: { text: string }) {
  return (
    <View className="bg-primary-color/20 rounded-full p-3 flex-row gap-x-3">
      <Octicons name="verified" size={20} color="#007595" />
      <Text className="text-cyan-700 font-semibold">{text}</Text>
    </View>
  );
}
