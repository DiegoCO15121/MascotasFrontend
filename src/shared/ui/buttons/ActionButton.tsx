import { Text, Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const style = {
  edit: {
    bg: "bg-orange-200",
    text: "text-orange-600",
    label: "Editar",
    icon: "create-outline",
  },
  delete: {
    bg: "bg-red-200",
    text: "text-red-600",
    label: "Eliminar",
    icon: "trash-outline",
  },
};

type ActionType = keyof typeof style;

type ActionButtonProps = {
  action: ActionType;
  onPress?: () => void;
};

export default function ActionButton({ action, onPress }: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`px-4 py-2 rounded-full w-full flex-1 ${style[action].bg}`}
    >
      <View className="flex-row items-center justify-center gap-2">
        <Ionicons
          name={style[action].icon as any}
          size={18}
          color={action === "edit" ? "rgb(234 88 12)" : "rgb(220 38 38)"}
        />

        <Text
          className={`text-lg font-semibold text-center ${style[action].text}`}
        >
          {style[action].label}
        </Text>
      </View>
    </Pressable>
  );
}
