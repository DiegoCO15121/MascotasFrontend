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
    <View className="bg-white rounded-2xl px-4 py-4">
      <View
        className="flex-row items-center gap-x-2.5 pb-3 mb-3"
        style={{ borderBottomWidth: 0.5, borderBottomColor: "#E5E7EB" }}
      >
        <View
          className="rounded-lg items-center justify-center"
          style={{ width: 32, height: 32, backgroundColor: iconBg }}
        >
          <MaterialIcons name={iconName as any} size={17} color={iconColor} />
        </View>
        <View>
          <Text
            className="text-slate-700 font-semibold"
            style={{ fontSize: 14 }}
          >
            {title}
          </Text>
          <Text className="text-slate-400" style={{ fontSize: 11 }}>
            {subtitle}
          </Text>
        </View>
      </View>
      {children}
    </View>
  );
}
