import { Text } from "react-native";

export default function FieldValue({
  value,
}: {
  value: string | number | null | undefined;
}) {
  if (value === null || value === undefined) {
    return (
      <Text className="text-slate-400 italic" style={{ fontSize: 13 }}>
        Sin especificar
      </Text>
    );
  }
  return (
    <Text className="text-slate-700 dark:text-neutral-100" style={{ fontSize: 13 }}>
      {String(value)}
    </Text>
  );
}
