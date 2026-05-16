import { Text, View } from "react-native";
import { BADGE_STYLES, BadgeVariant } from "../../data/cardsData";
import { MaterialIcons } from "@expo/vector-icons";

export default function Badge({
  label,
  icon,
  variant,
}: {
  label: string;
  icon: string;
  variant: BadgeVariant;
}) {
  const style = BADGE_STYLES[variant];
  return (
    <View
      className="flex-row items-center gap-x-1 self-start rounded-full px-2 py-1"
      style={{ backgroundColor: style.bg }}
    >
      <MaterialIcons name={icon as any} size={13} color={style.text} />
      <Text className="text-[13px] font-semibold" style={{ color: style.text }}>
        {label}
      </Text>
    </View>
  );
}
