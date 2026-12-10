import { MaterialIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function SectionCard({
  iconName,
  iconBg,
  iconColor,
  title,
  subtitle,
  children,
}: {
  iconName: string;
  iconBg: string;
  iconColor: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <View className="bg-primary-color/10 rounded-2xl px-4 py-4">
      <View
        className="flex-row items-center gap-x-2.5 pb-3 mb-3 border-b border-gray-200 dark:border-neutral-800"
      >
        <View
          className="rounded-lg items-center justify-center size-15 "
        >
          <MaterialIcons name={iconName as any} size={20} color={iconColor} />
        </View>
        <View>
          <Text
            className="text-slate-700 dark:text-neutral-100 font-semibold text-xl"
            style={{color: iconColor}}
          >
            {title}
          </Text>
          <Text className="text-slate-400 text-lg">
            {subtitle}
          </Text>
        </View>
      </View>
      {children}
    </View>
  );
}
