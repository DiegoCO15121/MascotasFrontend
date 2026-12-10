import Entypo from "@expo/vector-icons/Entypo";
import React from "react";
import { Text, View } from "react-native";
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
} from "../gluestack/select";

type InputSelectProps = {
  data: { label: string; value: string }[];
  label: string;
  onChange: (dta: string) => void;
  value: string;
};

export default function InputSelect({
  data,
  label,
  onChange,
  value,
}: InputSelectProps) {
  const intialLabel = data.find((d) => d.value === value)?.label;

  return (
    <View className="gap-y-2 ">
      <Text className="text-slate-500 dark:text-neutral-400 font-bold">{label}</Text>
      <Select
        key={value}
        selectedValue={value}
        initialLabel={intialLabel}
        onValueChange={onChange}
        className=" p-1"
      >
        <SelectTrigger
          variant="outline"
          size="md"
          className="flex flex-row justify-between border-slate-400!"
        >
          <SelectInput className="text-slate-500 dark:text-neutral-400" placeholder="Select option" />
          <Entypo name="chevron-down" size={24} color="#62748e" />
        </SelectTrigger>
        <SelectPortal>
          <SelectBackdrop />
          <SelectContent>
            <SelectDragIndicatorWrapper>
              <SelectDragIndicator />
            </SelectDragIndicatorWrapper>
            {data.map((d) => (
              <SelectItem key={d.value} label={d.label} value={d.value} />
            ))}
          </SelectContent>
        </SelectPortal>
      </Select>
    </View>
  );
}
