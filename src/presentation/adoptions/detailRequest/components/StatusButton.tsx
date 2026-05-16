import { REQUEST_STATUS } from "@/domain/adoption/enums";
import { useState } from "react";
import { View } from "react-native";
import { STATUS_CONFIG, STATUS_TEXT_COLOR } from "../data/buttonData";
import { translateAdoptionStatus } from "@/shared/lib/translateAdoptionStatus";
import { Entypo } from "@expo/vector-icons";
import { Text } from "react-native";
import {
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
} from "@/shared/ui/gluestack/select";

type StatusButtonProps = {
  initialStatus?: REQUEST_STATUS;
  readOnly?: boolean;
  onChange?: (status: REQUEST_STATUS) => void;
};

export default function StatusButton({
  initialStatus = REQUEST_STATUS.PENDING,
  readOnly = false,
  onChange,
}: StatusButtonProps) {
  const [status, setStatus] = useState<REQUEST_STATUS>(initialStatus);

  const config = STATUS_CONFIG[status];

  const isReadOnly = readOnly || config.transitions.length === 0;

  const selectData = config.transitions.map((s) => ({
    label: translateAdoptionStatus(s),
    value: s,
  }));

  const handleChange = (value: string) => {
    const next = value as REQUEST_STATUS;
    setStatus(next);
    onChange?.(next);
  };

  return (
    <View className="gap-y-1">
      {isReadOnly ? (
        <View
          className={`flex-row justify-center items-center gap-x-2 rounded-full px-4 py-2 ${config.badge}`}
        >
          <Text
            className={`text-lg font-semibold uppercase text-center ${STATUS_TEXT_COLOR[status]}`}
          >
            {config.label}
          </Text>
        </View>
      ) : (
        <Select
          defaultValue={status}
          initialLabel={config.label}
          onValueChange={handleChange}
        >
          <SelectTrigger
            variant="outline"
            size="md"
            className={`flex-row items-center justify-center rounded-full px-4 ${config.badge}`}
          >
            <View className="flex-row items-center gap-x-2">
              <SelectInput
                className={`text-lg font-semibold ${STATUS_TEXT_COLOR[status]}`}
                placeholder={config.label}
              />
            </View>
            <Entypo name="chevron-down" size={18} color={config.iconColor} />
          </SelectTrigger>

          <SelectPortal>
            <SelectBackdrop />
            <SelectContent>
              <SelectDragIndicatorWrapper>
                <SelectDragIndicator />
              </SelectDragIndicatorWrapper>
              {selectData.map((d) => (
                <SelectItem key={d.value} label={d.label} value={d.value} />
              ))}
            </SelectContent>
          </SelectPortal>
        </Select>
      )}

      {!isReadOnly && (
        <Text className="text-md text-center text-slate-400 pl-2">
          Toca para cambiar el estado
        </Text>
      )}
    </View>
  );
}
